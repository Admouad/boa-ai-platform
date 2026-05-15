package com.example.boafaqchatbot.service;

import com.example.boafaqchatbot.entity.LoanRequest;
import com.example.boafaqchatbot.repository.LoanRequestRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class LoanRequestService {

    private final LoanRequestRepository repository;

    public LoanRequestService(LoanRequestRepository repository) {
        this.repository = repository;
    }

    // ✅ créer demande
    public LoanRequest createRequest(LoanRequest request) {

        request.setStatus("PENDING");

        request.setCreatedAt(LocalDateTime.now());

        return repository.save(request);
    }

    // ✅ récupérer toutes les demandes
    public List<LoanRequest> getAllRequests() {
        return repository.findAll();
    }

    // ✅ accepter demande
    public LoanRequest approveRequest(Long id) {

        LoanRequest request = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Demande introuvable"));

        request.setStatus("APPROVED");

        return repository.save(request);
    }

    // ✅ refuser demande
    public LoanRequest rejectRequest(Long id) {

        LoanRequest request = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Demande introuvable"));

        request.setStatus("REJECTED");

        return repository.save(request);
    }

    // ✅ récupérer une demande
    public LoanRequest getRequest(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Demande introuvable"));
    }
}