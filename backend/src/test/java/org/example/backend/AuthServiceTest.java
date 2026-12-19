package org.example.backend;

import org.example.backend.auth.AppUser;
import org.example.backend.auth.AuthResponse;
import org.example.backend.auth.AuthService;
import org.example.backend.auth.DuplicateUserException;
import org.example.backend.auth.InvalidCredentialsException;
import org.example.backend.auth.LoginRequest;
import org.example.backend.auth.RegisterRequest;
import org.example.backend.auth.UserRepository;
import org.example.backend.security.JwtService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class AuthServiceTest {

    private UserRepository userRepository;
    private PasswordEncoder passwordEncoder;
    private AuthService authService;

    @BeforeEach
    void setUp() {
        userRepository = mock(UserRepository.class);
        passwordEncoder = new BCryptPasswordEncoder();
        JwtService jwtService = new JwtService("test-only-secret-that-is-long-enough-1234567890", 3600000);
        authService = new AuthService(userRepository, passwordEncoder, jwtService);
    }

    @Test
    void register_shouldHashPasswordAndReturnToken() {
        RegisterRequest request = new RegisterRequest("Test User", "testuser", "test@example.com", "password123");
        when(userRepository.existsByUsername("testuser")).thenReturn(false);
        when(userRepository.existsByEmail("test@example.com")).thenReturn(false);

        AuthResponse response = authService.register(request);

        assertEquals("testuser", response.username());
        assertNotNull(response.token());
        verify(userRepository).save(argThat(user ->
                !user.passwordHash().equals("password123")
                        && passwordEncoder.matches("password123", user.passwordHash())));
    }

    @Test
    void register_shouldThrow_whenUsernameTaken() {
        RegisterRequest request = new RegisterRequest("Test User", "testuser", "test@example.com", "password123");
        when(userRepository.existsByUsername("testuser")).thenReturn(true);

        assertThrows(DuplicateUserException.class, () -> authService.register(request));
        verify(userRepository, never()).save(any());
    }

    @Test
    void register_shouldThrow_whenEmailTaken() {
        RegisterRequest request = new RegisterRequest("Test User", "testuser", "test@example.com", "password123");
        when(userRepository.existsByUsername("testuser")).thenReturn(false);
        when(userRepository.existsByEmail("test@example.com")).thenReturn(true);

        assertThrows(DuplicateUserException.class, () -> authService.register(request));
        verify(userRepository, never()).save(any());
    }

    @Test
    void login_shouldReturnToken_whenCredentialsCorrect() {
        AppUser user = new AppUser("1", "Test User", "testuser", "test@example.com",
                passwordEncoder.encode("password123"));
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(user));

        AuthResponse response = authService.login(new LoginRequest("testuser", "password123"));

        assertEquals("testuser", response.username());
        assertNotNull(response.token());
    }

    @Test
    void login_shouldThrow_whenPasswordWrong() {
        AppUser user = new AppUser("1", "Test User", "testuser", "test@example.com",
                passwordEncoder.encode("password123"));
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(user));

        assertThrows(InvalidCredentialsException.class,
                () -> authService.login(new LoginRequest("testuser", "wrong-password")));
    }

    @Test
    void login_shouldThrow_whenUserUnknown() {
        when(userRepository.findByUsername("nobody")).thenReturn(Optional.empty());

        assertThrows(InvalidCredentialsException.class,
                () -> authService.login(new LoginRequest("nobody", "password123")));
    }
}
