package com.codecole.api.service;

import com.codecole.api.domain.AppUser;
import com.codecole.api.domain.AuthProvider;
import com.codecole.api.domain.Language;
import com.codecole.api.domain.Lesson;
import com.codecole.api.domain.LessonProgress;
import com.codecole.api.domain.LoginCode;
import com.codecole.api.domain.ProgressStatus;
import com.codecole.api.domain.SchoolClass;
import com.codecole.api.domain.UserStatus;
import com.codecole.api.dto.TeacherDtos.ClassResponse;
import com.codecole.api.dto.TeacherDtos.CreateClassRequest;
import com.codecole.api.dto.TeacherDtos.CreateStudentsRequest;
import com.codecole.api.dto.TeacherDtos.CreateStudentsResponse;
import com.codecole.api.dto.TeacherDtos.GenerateCodeResponse;
import com.codecole.api.dto.TeacherDtos.LanguageProgressDto;
import com.codecole.api.dto.TeacherDtos.StudentDetailResponse;
import com.codecole.api.dto.TeacherDtos.StudentInput;
import com.codecole.api.dto.TeacherDtos.StudentProgressDto;
import com.codecole.api.dto.TeacherDtos.StudentProgressItem;
import com.codecole.api.dto.TeacherDtos.StudentWithCode;
import com.codecole.api.dto.TeacherDtos.TeacherProgressResponse;
import com.codecole.api.repo.AppUserRepository;
import com.codecole.api.repo.LanguageRepository;
import com.codecole.api.repo.LessonProgressRepository;
import com.codecole.api.repo.LessonRepository;
import com.codecole.api.repo.LoginCodeRepository;
import com.codecole.api.repo.SchoolClassRepository;
import com.codecole.api.service.CodeGenerator.GeneratedCode;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class TeacherService {

    private final SchoolClassRepository classes;
    private final AppUserRepository users;
    private final LoginCodeRepository codes;
    private final LanguageRepository languages;
    private final LessonRepository lessons;
    private final LessonProgressRepository progress;
    private final CodeGenerator codeGenerator;
    private final PasswordEncoder encoder;

    public TeacherService(SchoolClassRepository classes,
                          AppUserRepository users,
                          LoginCodeRepository codes,
                          LanguageRepository languages,
                          LessonRepository lessons,
                          LessonProgressRepository progress,
                          CodeGenerator codeGenerator,
                          PasswordEncoder encoder) {
        this.classes = classes;
        this.users = users;
        this.codes = codes;
        this.languages = languages;
        this.lessons = lessons;
        this.progress = progress;
        this.codeGenerator = codeGenerator;
        this.encoder = encoder;
    }

    @Transactional
    public ClassResponse createOrUpdateClass(Long teacherId, CreateClassRequest req) {
        SchoolClass cls = classes.findByTeacherId(teacherId).orElseGet(SchoolClass::new);
        cls.setTeacherId(teacherId);
        cls.setName(req.name());
        cls = classes.save(cls);
        return new ClassResponse(cls.getId(), cls.getName());
    }

    @Transactional(readOnly = true)
    public ClassResponse getClass(Long teacherId) {
        return classes.findByTeacherId(teacherId)
                .map(c -> new ClassResponse(c.getId(), c.getName()))
                .orElse(null);
    }

    @Transactional
    public CreateStudentsResponse createStudents(Long teacherId, CreateStudentsRequest req) {
        SchoolClass cls = requireClass(teacherId);
        List<StudentWithCode> created = new ArrayList<>();
        for (StudentInput in : req.students()) {
            AppUser user = new AppUser();
            user.setAuthProvider(AuthProvider.LOCAL);
            user.setClassId(cls.getId());
            user.setPrenom(in.prenom());
            user.setNom(in.nom());
            user.setStatus(UserStatus.PENDING);
            user = users.save(user);

            GeneratedCode code = newCodeFor(user.getId());
            created.add(new StudentWithCode(user.getId(), user.getPrenom(), user.getNom(), code.full()));
        }
        return new CreateStudentsResponse(created);
    }

    @Transactional
    public GenerateCodeResponse regenerateCode(Long teacherId, Long studentId) {
        SchoolClass cls = requireClass(teacherId);
        AppUser user = users.findById(studentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Élève introuvable."));
        if (!cls.getId().equals(user.getClassId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cet élève n'appartient pas à votre classe.");
        }
        if (user.getStatus() == UserStatus.ACTIVE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Le compte est déjà activé : un nouveau code est inutile.");
        }
        GeneratedCode code = newCodeFor(user.getId());
        return new GenerateCodeResponse(user.getId(), code.full());
    }

    /** Crée (ou remplace) la ligne login_code de l'élève et renvoie le code en clair. */
    private GeneratedCode newCodeFor(Long userId) {
        GeneratedCode code = codeGenerator.generate();
        LoginCode lc = codes.findByUserId(userId).orElseGet(LoginCode::new);
        lc.setUserId(userId);
        lc.setCodeHash(encoder.encode(code.full()));
        lc.setCodePrefix(code.prefix());
        lc.setRedeemedAt(null);
        codes.save(lc);
        return code;
    }

    @Transactional(readOnly = true)
    public TeacherProgressResponse progressForClass(Long teacherId) {
        SchoolClass cls = requireClass(teacherId);
        List<AppUser> students = users.findByClassIdOrderByNomAscPrenomAsc(cls.getId());
        List<Long> studentIds = students.stream().map(AppUser::getId).toList();

        // Cartographie leçon -> code langage (une seule passe).
        Map<Long, String> langIdToCode = languages.findAll().stream()
                .collect(Collectors.toMap(Language::getId, Language::getCode));
        Map<Long, String> lessonToLangCode = lessons.findAll().stream()
                .collect(Collectors.toMap(Lesson::getId,
                        l -> langIdToCode.getOrDefault(l.getLanguageId(), "?")));

        Map<Long, List<LessonProgress>> progressByUser = studentIds.isEmpty()
                ? Map.of()
                : progress.findByUserIdIn(studentIds).stream()
                    .collect(Collectors.groupingBy(LessonProgress::getUserId));

        Map<Long, LoginCode> codeByUser = studentIds.isEmpty()
                ? Map.of()
                : codes.findByUserIdIn(studentIds).stream()
                    .collect(Collectors.toMap(LoginCode::getUserId, Function.identity()));

        List<StudentProgressDto> rows = new ArrayList<>();
        for (AppUser s : students) {
            List<LessonProgress> list = progressByUser.getOrDefault(s.getId(), List.of());

            int started = list.size();
            int completed = 0;
            int totalScore = 0;
            Map<String, int[]> perLang = new LinkedHashMap<>(); // code -> [started, completed, score]
            for (LessonProgress lp : list) {
                String langCode = lessonToLangCode.getOrDefault(lp.getLessonId(), "?");
                int[] agg = perLang.computeIfAbsent(langCode, k -> new int[3]);
                agg[0]++;
                agg[2] += lp.getScore();
                totalScore += lp.getScore();
                if (lp.getStatus() == ProgressStatus.COMPLETED) {
                    completed++;
                    agg[1]++;
                }
            }
            List<LanguageProgressDto> byLanguage = perLang.entrySet().stream()
                    .map(e -> new LanguageProgressDto(e.getKey(), e.getValue()[0], e.getValue()[1], e.getValue()[2]))
                    .toList();

            LoginCode lc = codeByUser.get(s.getId());
            rows.add(new StudentProgressDto(
                    s.getId(), s.getPrenom(), s.getNom(), s.getEmail(), s.getStatus().name(),
                    lc != null, lc != null ? lc.getCodePrefix() : null, lc != null && lc.getRedeemedAt() != null,
                    started, completed, totalScore, byLanguage));
        }
        return new TeacherProgressResponse(cls.getName(), rows);
    }

    @Transactional(readOnly = true)
    public StudentDetailResponse studentDetail(Long teacherId, Long studentId) {
        SchoolClass cls = requireClass(teacherId);
        AppUser user = users.findById(studentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Élève introuvable."));
        if (!cls.getId().equals(user.getClassId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cet élève n'appartient pas à votre classe.");
        }

        Map<Long, String> langIdToCode = languages.findAll().stream()
                .collect(Collectors.toMap(Language::getId, Language::getCode));
        Map<Long, Lesson> lessonById = lessons.findAll().stream()
                .collect(Collectors.toMap(Lesson::getId, l -> l));

        List<StudentProgressItem> items = progress.findByUserId(studentId).stream().map(lp -> {
            Lesson lesson = lessonById.get(lp.getLessonId());
            String langCode = lesson != null ? langIdToCode.getOrDefault(lesson.getLanguageId(), "?") : "?";
            String slug = lesson != null ? lesson.getSlug() : String.valueOf(lp.getLessonId());
            return new StudentProgressItem(langCode, slug, lp.getStatus().name(), lp.getScore());
        }).toList();

        LoginCode lc = codes.findByUserId(studentId).orElse(null);
        return new StudentDetailResponse(
                user.getId(), user.getPrenom(), user.getNom(), user.getEmail(), user.getStatus().name(),
                lc != null, lc != null ? lc.getCodePrefix() : null, lc != null && lc.getRedeemedAt() != null,
                items);
    }

    private SchoolClass requireClass(Long teacherId) {
        return classes.findByTeacherId(teacherId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Créez d'abord votre classe."));
    }
}
