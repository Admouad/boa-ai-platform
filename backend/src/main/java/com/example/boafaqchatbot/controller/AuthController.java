package com.example.boafaqchatbot.controller;

import com.example.boafaqchatbot.entity.User;
import com.example.boafaqchatbot.service.AuthService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {

        this.authService = authService;
    }

    // =========================
    // REGISTER
    // =========================

    @PostMapping("/register")
    public User register(@RequestBody User user) {

        return authService.register(user);
    }

    // =========================
    // LOGIN
    // =========================

    @PostMapping("/login")
    public Map<String, Object> login(
            @RequestBody Map<String, String> body
    ) {

        String email = body.get("email");

        String password = body.get("password");

        User user =
                authService.login(email, password);

        Map<String, Object> response =
                new HashMap<>();

        response.put("id", user.getId());

        response.put("name", user.getName());

        response.put("email", user.getEmail());

        response.put("role", user.getRole());

        return response;
    }
    // =========================
    // VERIFY ADMIN PASSWORD
    // =========================

    @PostMapping("/verify-admin-password")

    public boolean verifyAdminPassword(

            @RequestBody Map<String, String> body
    ) {

        String email =
                body.get("email");

        String password =
                body.get("password");

        try {

            User user =
                    authService.login(
                            email,
                            password
                    );

            return "ADMIN".equals(
                    user.getRole()
            );

        } catch (Exception e) {

            return false;
        }
    }
}
