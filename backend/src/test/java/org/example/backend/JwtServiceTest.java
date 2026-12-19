package org.example.backend;

import org.example.backend.security.JwtService;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    private final JwtService jwtService =
            new JwtService("test-only-secret-that-is-long-enough-1234567890", 3600000);

    @Test
    void generateToken_shouldContainUsername() {
        String token = jwtService.generateToken("testuser");
        assertEquals("testuser", jwtService.extractUsername(token));
    }

    @Test
    void extractUsername_shouldRejectTamperedToken() {
        String token = jwtService.generateToken("testuser");
        String tampered = token.substring(0, token.length() - 2) + "xx";
        assertThrows(Exception.class, () -> jwtService.extractUsername(tampered));
    }

    @Test
    void constructor_shouldRejectShortSecret() {
        assertThrows(IllegalStateException.class, () -> new JwtService("short", 3600000));
    }
}
