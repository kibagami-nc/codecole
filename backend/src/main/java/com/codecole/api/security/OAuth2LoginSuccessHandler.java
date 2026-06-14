package com.codecole.api.security;

import com.codecole.api.domain.AppUser;
import com.codecole.api.domain.AuthProvider;
import com.codecole.api.domain.UserStatus;
import com.codecole.api.repo.AppUserRepository;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.Instant;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

/**
 * Pont entre la connexion Google (basée session/redirection) et le monde JWT
 * sans état : on crée/retrouve l'apprenant par son "sub" Google, on émet un
 * JWT de session, puis on redirige le navigateur vers le front avec le jeton
 * dans le fragment (#token=...).
 */
@Component
public class OAuth2LoginSuccessHandler implements AuthenticationSuccessHandler {

    private final AppUserRepository users;
    private final JwtService jwt;
    private final String successRedirect;

    public OAuth2LoginSuccessHandler(
            AppUserRepository users,
            JwtService jwt,
            @Value("${app.oauth2.success-redirect}") String successRedirect) {
        this.users = users;
        this.jwt = jwt;
        this.successRedirect = successRedirect;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication)
            throws IOException, ServletException {

        OAuth2User oauthUser = (OAuth2User) authentication.getPrincipal();
        String sub = stringAttr(oauthUser, "sub");
        String email = stringAttr(oauthUser, "email");
        String name = stringAttr(oauthUser, "name");
        String picture = stringAttr(oauthUser, "picture");

        // 1) compte Google déjà connu ? 2) sinon, compte existant avec le même
        // email (élève local) → on le lie. 3) sinon, nouveau compte autonome.
        AppUser user = users.findByGoogleSub(sub).orElse(null);
        if (user == null && email != null) {
            user = users.findByEmailIgnoreCase(email).orElse(null);
            if (user != null) {
                user.setGoogleSub(sub); // lier le compte existant à Google
            }
        }
        if (user == null) {
            user = new AppUser();
            user.setAuthProvider(AuthProvider.GOOGLE);
            user.setGoogleSub(sub);
            user.setStatus(UserStatus.ACTIVE);
            if (name != null && name.contains(" ")) {
                int sp = name.indexOf(' ');
                user.setPrenom(name.substring(0, sp));
                user.setNom(name.substring(sp + 1));
            } else {
                user.setPrenom(name);
            }
        }
        // On ne pose l'email que s'il est absent (on a déjà résolu les conflits ci-dessus).
        if (user.getEmail() == null && email != null) {
            user.setEmail(email);
        }
        user.setAvatarUrl(picture);
        user.setLastLoginAt(Instant.now());
        user = users.save(user);

        String token = jwt.generateSessionToken(user.getId(), "STUDENT", user.getEmail());
        response.sendRedirect(successRedirect + "#token=" + token);
    }

    private static String stringAttr(OAuth2User user, String key) {
        Object v = user.getAttribute(key);
        return v != null ? v.toString() : null;
    }
}
