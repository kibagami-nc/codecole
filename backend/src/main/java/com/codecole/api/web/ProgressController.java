package com.codecole.api.web;

import com.codecole.api.dto.ProgressDtos.MyProgressItem;
import com.codecole.api.dto.ProgressDtos.ProgressAck;
import com.codecole.api.dto.ProgressDtos.StartLessonRequest;
import com.codecole.api.dto.ProgressDtos.SubmitProgressRequest;
import com.codecole.api.security.AppPrincipal;
import com.codecole.api.service.ProgressService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private final ProgressService progress;

    public ProgressController(ProgressService progress) {
        this.progress = progress;
    }

    @PostMapping("/start")
    public ProgressAck start(@AuthenticationPrincipal AppPrincipal principal,
                             @Valid @RequestBody StartLessonRequest req) {
        return progress.startLesson(principal.userId(), req);
    }

    @PostMapping("/submit")
    public ProgressAck submit(@AuthenticationPrincipal AppPrincipal principal,
                              @Valid @RequestBody SubmitProgressRequest req) {
        return progress.submit(principal.userId(), req);
    }

    @GetMapping("/me")
    public List<MyProgressItem> myProgress(@AuthenticationPrincipal AppPrincipal principal) {
        return progress.myProgress(principal.userId());
    }
}
