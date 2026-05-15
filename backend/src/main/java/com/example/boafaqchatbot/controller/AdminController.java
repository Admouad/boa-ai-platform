package com.example.boafaqchatbot.controller;

import com.example.boafaqchatbot.dto.AdminStatsDTO;
import com.example.boafaqchatbot.entity.Activity;
import com.example.boafaqchatbot.entity.User;
import com.example.boafaqchatbot.repository.ActivityRepository;
import com.example.boafaqchatbot.repository.LoanRequestRepository;
import com.example.boafaqchatbot.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.sql.DataSource;
import java.sql.Connection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController

@RequestMapping("/api/admin")

@CrossOrigin(origins = "*")

public class AdminController {

    // =========================
    // REPOSITORIES
    // =========================

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LoanRequestRepository loanRequestRepository;

    @Autowired
    private ActivityRepository activityRepository;

    @Autowired
    private DataSource dataSource;

    // =========================
    // USERS
    // =========================

    @GetMapping("/users")

    public List<User> getAllUsers() {

        return userRepository.findAll();
    }

    // =========================
    // DELETE USER
    // =========================

    @DeleteMapping("/users/{id}")

    public void deleteUser(
            @PathVariable Long id
    ) {

        userRepository.deleteById(id);

        // SAVE ACTIVITY

        Activity activity =
                new Activity();

        activity.setType(
                "DELETE_USER"
        );

        activity.setMessage(
                "Utilisateur supprimé ID : " + id
        );

        activityRepository.save(
                activity
        );
    }

    // =========================
    // CHANGE ROLE
    // =========================

    @PutMapping("/users/{id}/role")

    public User changeRole(

            @PathVariable Long id,

            @RequestParam String role
    ) {

        Optional<User> optionalUser =
                userRepository.findById(id);

        if (optionalUser.isPresent()) {

            User user =
                    optionalUser.get();

            user.setRole(role);

            User updatedUser =
                    userRepository.save(user);

            // SAVE ACTIVITY

            Activity activity =
                    new Activity();

            activity.setType(
                    "ROLE_CHANGE"
            );

            activity.setMessage(
                    "Rôle modifié vers : " + role
            );

            activityRepository.save(
                    activity
            );

            return updatedUser;
        }

        return null;
    }

    // =========================
    // STATS
    // =========================

    @GetMapping("/stats")

    public AdminStatsDTO getStats() {

        AdminStatsDTO stats =
                new AdminStatsDTO();

        // USERS

        stats.setTotalUsers(
                userRepository.count()
        );

        // LOANS

        stats.setTotalLoans(
                loanRequestRepository.count()
        );

        // APPROVED

        long approved =

                loanRequestRepository
                        .findAll()
                        .stream()
                        .filter(loan ->

                                "APPROVED".equals(
                                        loan.getStatus()
                                )
                        )
                        .count();

        stats.setApprovedLoans(
                approved
        );

        // REJECTED

        long rejected =

                loanRequestRepository
                        .findAll()
                        .stream()
                        .filter(loan ->

                                "REJECTED".equals(
                                        loan.getStatus()
                                )
                        )
                        .count();

        stats.setRejectedLoans(
                rejected
        );

        return stats;
    }

    // =========================
    // SYSTEM STATUS
    // =========================

    @GetMapping("/system-status")

    public Map<String, Object> getSystemStatus() {

        Map<String, Object> status =
                new HashMap<>();

        // BACKEND

        status.put(
                "backend",
                true
        );

        // DATABASE

        boolean databaseOk = false;

        try (

                Connection connection =
                        dataSource.getConnection()

        ) {

            databaseOk =
                    connection.isValid(2);

        } catch (Exception e) {

            databaseOk = false;
        }

        status.put(
                "database",
                databaseOk
        );

        // API

        status.put(
                "api",
                true
        );

        return status;
    }

    // =========================
    // ACTIVITIES
    // =========================

    @GetMapping("/activities")

    public List<Activity> getActivities() {

        return activityRepository
                .findTop10ByOrderByCreatedAtDesc();
    }
}