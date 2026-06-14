package com.codecole.api.web;

import com.codecole.api.dto.ExecuteDtos.ExecuteRequest;
import com.codecole.api.dto.ExecuteDtos.ExecuteResponse;
import com.codecole.api.service.JavaExecService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Exécution de code côté serveur. Protégé par la chaîne /api/** (JWT requis,
 * voir SecurityConfig : anyRequest().authenticated()).
 */
@RestController
@RequestMapping("/api/execute")
public class ExecuteController {

    private final JavaExecService javaExec;

    public ExecuteController(JavaExecService javaExec) {
        this.javaExec = javaExec;
    }

    @PostMapping("/java")
    public ExecuteResponse java(@Valid @RequestBody ExecuteRequest req) {
        return javaExec.run(req.code());
    }
}
