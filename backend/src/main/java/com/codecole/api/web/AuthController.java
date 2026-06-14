package com.codecole.api.web;

import com.codecole.api.dto.AuthDtos.LoginRequest;
import com.codecole.api.dto.AuthDtos.MeResponse;
import com.codecole.api.dto.AuthDtos.ProvidersResponse;
import com.codecole.api.dto.AuthDtos.RedeemCodeRequest;
import com.codecole.api.dto.AuthDtos.RedeemCodeResponse;
import com.codecole.api.dto.AuthDtos.SetCredentialsRequest;
import com.codecole.api.dto.AuthDtos.TokenResponse;
import com.codecole.api.security.AppPrincipal;
import com.codecole.api.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService auth;

    public AuthController(AuthService auth) {
        this.auth = auth;
    }

    @PostMapping("/login")
    public TokenResponse login(@Valid @RequestBody LoginRequest req) {
        return auth.login(req);
    }

    @PostMapping("/redeem-code")
    public RedeemCodeResponse redeemCode(@Valid @RequestBody RedeemCodeRequest req) {
        return auth.redeemCode(req.code());
    }

    @PostMapping("/set-credentials")
    public TokenResponse setCredentials(
            @RequestHeader(value = "Authorization", required = false) String authorization,
            @Valid @RequestBody SetCredentialsRequest req) {
        return auth.setCredentials(authorization, req);
    }

    @GetMapping("/me")
    public MeResponse me(@AuthenticationPrincipal AppPrincipal principal) {
        return auth.me(principal);
    }

    @GetMapping("/providers")
    public ProvidersResponse providers() {
        return new ProvidersResponse(auth.googleEnabled());
    }
}
