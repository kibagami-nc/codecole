package com.codecole.api.web;

import com.codecole.api.dto.TeacherDtos.ClassResponse;
import com.codecole.api.dto.TeacherDtos.CreateClassRequest;
import com.codecole.api.dto.TeacherDtos.CreateStudentsRequest;
import com.codecole.api.dto.TeacherDtos.CreateStudentsResponse;
import com.codecole.api.dto.TeacherDtos.GenerateCodeResponse;
import com.codecole.api.dto.TeacherDtos.StudentDetailResponse;
import com.codecole.api.dto.TeacherDtos.TeacherProgressResponse;
import com.codecole.api.security.AppPrincipal;
import com.codecole.api.service.TeacherService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/teacher")
public class TeacherController {

    private final TeacherService teacher;

    public TeacherController(TeacherService teacher) {
        this.teacher = teacher;
    }

    @PostMapping("/class")
    public ClassResponse createClass(@AuthenticationPrincipal AppPrincipal principal,
                                     @Valid @RequestBody CreateClassRequest req) {
        return teacher.createOrUpdateClass(principal.userId(), req);
    }

    @GetMapping("/class")
    public ClassResponse getClass(@AuthenticationPrincipal AppPrincipal principal) {
        return teacher.getClass(principal.userId());
    }

    @PostMapping("/students")
    public CreateStudentsResponse createStudents(@AuthenticationPrincipal AppPrincipal principal,
                                                 @Valid @RequestBody CreateStudentsRequest req) {
        return teacher.createStudents(principal.userId(), req);
    }

    @PostMapping("/students/{id}/code")
    public GenerateCodeResponse regenerateCode(@AuthenticationPrincipal AppPrincipal principal,
                                               @PathVariable("id") Long studentId) {
        return teacher.regenerateCode(principal.userId(), studentId);
    }

    @GetMapping("/progress")
    public TeacherProgressResponse progress(@AuthenticationPrincipal AppPrincipal principal) {
        return teacher.progressForClass(principal.userId());
    }

    @GetMapping("/students/{id}")
    public StudentDetailResponse studentDetail(@AuthenticationPrincipal AppPrincipal principal,
                                               @PathVariable("id") Long studentId) {
        return teacher.studentDetail(principal.userId(), studentId);
    }
}
