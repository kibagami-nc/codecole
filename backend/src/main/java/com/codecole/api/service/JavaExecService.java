package com.codecole.api.service;

import com.codecole.api.dto.ExecuteDtos.ExecuteResponse;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.springframework.stereotype.Service;

/**
 * Compile puis exécute un court programme Java soumis par un élève, dans un
 * répertoire temporaire, avec un délai maximal (anti-boucle infinie).
 *
 * ⚠️ SÉCURITÉ — Exécuter du code arbitraire sur le serveur est sensible. Cette
 * implémentation pose un garde-fou minimal (timeout + répertoire jetable). Pour
 * un déploiement réel, il faut isoler davantage : conteneur dédié, quotas
 * CPU/mémoire, pas d'accès réseau, utilisateur sans privilèges. À durcir avant
 * la mise en production.
 */
@Service
public class JavaExecService {

    private static final Pattern PUBLIC_CLASS = Pattern.compile("public\\s+class\\s+(\\w+)");
    private static final long TIMEOUT_SECONDS = 10;

    public ExecuteResponse run(String code) {
        if (code == null || code.isBlank()) {
            return new ExecuteResponse("", "Aucun code fourni.");
        }
        // Le fichier doit porter le nom de la classe publique (règle de javac).
        String className = "Main";
        Matcher m = PUBLIC_CLASS.matcher(code);
        if (m.find()) {
            className = m.group(1);
        }

        Path dir = null;
        try {
            dir = Files.createTempDirectory("cc-java-");
            Path src = dir.resolve(className + ".java");
            Files.writeString(src, code, StandardCharsets.UTF_8);

            ProcessResult compile = exec(dir, "javac", "-encoding", "UTF-8", src.getFileName().toString());
            if (compile.timedOut) {
                return new ExecuteResponse("", "Compilation interrompue (temps dépassé).");
            }
            if (compile.exit != 0) {
                return new ExecuteResponse("", compile.stderr.isBlank() ? compile.stdout : compile.stderr);
            }

            ProcessResult run = exec(dir, "java", "-cp", ".", className);
            if (run.timedOut) {
                return new ExecuteResponse(run.stdout, "Exécution interrompue (boucle infinie ?).");
            }
            String error = (run.exit != 0 && !run.stderr.isBlank()) ? run.stderr : null;
            return new ExecuteResponse(run.stdout, error);
        } catch (IOException | InterruptedException e) {
            if (e instanceof InterruptedException) {
                Thread.currentThread().interrupt();
            }
            return new ExecuteResponse("", "Erreur d'exécution : " + e.getMessage());
        } finally {
            if (dir != null) {
                deleteRecursively(dir);
            }
        }
    }

    private record ProcessResult(int exit, String stdout, String stderr, boolean timedOut) {}

    private ProcessResult exec(Path dir, String... cmd) throws IOException, InterruptedException {
        Process p = new ProcessBuilder(cmd).directory(dir.toFile()).start();
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        ByteArrayOutputStream err = new ByteArrayOutputStream();
        Thread to = pump(p.getInputStream(), out);
        Thread te = pump(p.getErrorStream(), err);

        boolean finished = p.waitFor(TIMEOUT_SECONDS, TimeUnit.SECONDS);
        if (!finished) {
            p.destroyForcibly();
            to.join(1000);
            te.join(1000);
            return new ProcessResult(-1, out.toString(StandardCharsets.UTF_8), err.toString(StandardCharsets.UTF_8), true);
        }
        to.join(2000);
        te.join(2000);
        return new ProcessResult(p.exitValue(), out.toString(StandardCharsets.UTF_8), err.toString(StandardCharsets.UTF_8), false);
    }

    private Thread pump(InputStream in, ByteArrayOutputStream sink) {
        Thread t = new Thread(() -> {
            try {
                in.transferTo(sink);
            } catch (IOException ignored) {
                // flux fermé : rien à faire.
            }
        });
        t.setDaemon(true);
        t.start();
        return t;
    }

    private void deleteRecursively(Path dir) {
        try (var paths = Files.walk(dir)) {
            paths.sorted((a, b) -> b.compareTo(a)).forEach(p -> {
                try {
                    Files.deleteIfExists(p);
                } catch (IOException ignored) {
                    // best-effort.
                }
            });
        } catch (IOException ignored) {
            // best-effort.
        }
    }
}
