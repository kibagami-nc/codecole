package com.codecole.api.web;

import com.codecole.api.dto.CurriculumDtos.LanguageDto;
import com.codecole.api.service.CurriculumService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/curriculum")
public class CurriculumController {

    private final CurriculumService curriculum;

    public CurriculumController(CurriculumService curriculum) {
        this.curriculum = curriculum;
    }

    @GetMapping("/languages")
    public List<LanguageDto> languages() {
        return curriculum.listLanguages();
    }
}
