package com.example.boafaqchatbot.service;

import com.example.boafaqchatbot.entity.User;
import com.example.boafaqchatbot.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {

        this.userRepository = userRepository;
    }

    // =========================
    // REGISTER
    // =========================

    public User register(User user) {

        Optional<User> existingUser =
                userRepository.findByEmail(user.getEmail());

        if (existingUser.isPresent()) {

            throw new RuntimeException(
                    "Email déjà utilisé"
            );
        }

        // ROLE PAR DEFAUT

        if (user.getRole() == null || user.getRole().isEmpty()) {

            user.setRole("CLIENT");
        }

        return userRepository.save(user);
    }

    // =========================
    // LOGIN
    // =========================

    public User login(String email, String password) {

        Optional<User> user =
                userRepository.findByEmail(email);

        if (user.isEmpty()) {

            throw new RuntimeException(
                    "Utilisateur introuvable"
            );
        }

        if (!user.get().getPassword().equals(password)) {

            throw new RuntimeException(
                    "Mot de passe incorrect"
            );
        }

        return user.get();
    }
}