package com.codecole.api.config;

import com.codecole.api.domain.AppUser;
import com.codecole.api.domain.AuthProvider;
import com.codecole.api.domain.Language;
import com.codecole.api.domain.LoginCode;
import com.codecole.api.domain.PracticeMode;
import com.codecole.api.domain.SchoolClass;
import com.codecole.api.domain.Teacher;
import com.codecole.api.domain.UserStatus;
import com.codecole.api.repo.AppUserRepository;
import com.codecole.api.repo.LanguageRepository;
import com.codecole.api.repo.LoginCodeRepository;
import com.codecole.api.repo.SchoolClassRepository;
import com.codecole.api.repo.TeacherRepository;
import com.codecole.api.service.CodeGenerator;
import com.codecole.api.service.CodeGenerator.GeneratedCode;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Amorçage des données : les 6 langages (toujours), puis un jeu de
 * démonstration (prof + classe + élèves) si app.demo.seed=true (profil dev).
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final LanguageRepository languages;
    private final TeacherRepository teachers;
    private final SchoolClassRepository classes;
    private final AppUserRepository users;
    private final LoginCodeRepository codes;
    private final CodeGenerator codeGenerator;
    private final PasswordEncoder encoder;
    private final boolean demoSeed;

    public DataSeeder(LanguageRepository languages,
                      TeacherRepository teachers,
                      SchoolClassRepository classes,
                      AppUserRepository users,
                      LoginCodeRepository codes,
                      CodeGenerator codeGenerator,
                      PasswordEncoder encoder,
                      @Value("${app.demo.seed:false}") boolean demoSeed) {
        this.languages = languages;
        this.teachers = teachers;
        this.classes = classes;
        this.users = users;
        this.codes = codes;
        this.codeGenerator = codeGenerator;
        this.encoder = encoder;
        this.demoSeed = demoSeed;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedLanguages();
        if (demoSeed) {
            seedDemo();
        }
    }

    private void seedLanguages() {
        ensureLanguage("python", "Python", PracticeMode.PYODIDE, 1);
        ensureLanguage("html", "HTML", PracticeMode.LIVE_PREVIEW, 2);
        ensureLanguage("css", "CSS", PracticeMode.LIVE_PREVIEW, 3);
        ensureLanguage("java", "Java", PracticeMode.OUTPUT_CHECK, 4);
        ensureLanguage("c", "C", PracticeMode.OUTPUT_CHECK, 5);
        ensureLanguage("php", "PHP", PracticeMode.OUTPUT_CHECK, 6);
    }

    private void ensureLanguage(String code, String name, PracticeMode mode, int order) {
        if (languages.findByCode(code).isEmpty()) {
            Language l = new Language();
            l.setCode(code);
            l.setName(name);
            l.setMode(mode);
            l.setSortOrder(order);
            languages.save(l);
        }
    }

    private void seedDemo() {
        String teacherEmail = "prof@codecole.fr";
        if (teachers.findByEmailIgnoreCase(teacherEmail).isPresent()) {
            log.info("[demo] Données de démonstration déjà présentes — amorçage ignoré.");
            return;
        }

        Teacher teacher = new Teacher();
        teacher.setEmail(teacherEmail);
        teacher.setFullName("Prof. Démo");
        teacher.setPasswordHash(encoder.encode("demo1234"));
        teacher = teachers.save(teacher);

        SchoolClass cls = new SchoolClass();
        cls.setTeacherId(teacher.getId());
        cls.setName("Classe de démonstration");
        cls = classes.save(cls);

        // Élève déjà activé (connexion email/mot de passe immédiate).
        AppUser active = new AppUser();
        active.setAuthProvider(AuthProvider.LOCAL);
        active.setClassId(cls.getId());
        active.setPrenom("Camille");
        active.setNom("Martin");
        active.setEmail("eleve@codecole.fr");
        active.setPasswordHash(encoder.encode("demo1234"));
        active.setStatus(UserStatus.ACTIVE);
        users.save(active);

        // Élèves en attente de 1re connexion (à activer avec leur code).
        StringBuilder codesLog = new StringBuilder();
        for (String[] s : List.of(
                new String[]{"Léa", "Bernard"},
                new String[]{"Hugo", "Petit"},
                new String[]{"Inès", "Moreau"})) {
            AppUser u = new AppUser();
            u.setAuthProvider(AuthProvider.LOCAL);
            u.setClassId(cls.getId());
            u.setPrenom(s[0]);
            u.setNom(s[1]);
            u.setStatus(UserStatus.PENDING);
            u = users.save(u);

            GeneratedCode code = codeGenerator.generate();
            LoginCode lc = new LoginCode();
            lc.setUserId(u.getId());
            lc.setCodeHash(encoder.encode(code.full()));
            lc.setCodePrefix(code.prefix());
            codes.save(lc);
            codesLog.append(String.format("     %-16s %s %s%n", code.full(), s[0], s[1]));
        }

        log.info("\n"
                + "  ┌───────────────────────────────────────────────────────────┐\n"
                + "  │  CodeCole — comptes de démonstration                        │\n"
                + "  ├───────────────────────────────────────────────────────────┤\n"
                + "  │  Professeur :  prof@codecole.fr   / demo1234                │\n"
                + "  │  Élève      :  eleve@codecole.fr  / demo1234                │\n"
                + "  │  Codes de 1re connexion (élèves en attente) :               │\n"
                + "  └───────────────────────────────────────────────────────────┘\n"
                + codesLog);
    }
}
