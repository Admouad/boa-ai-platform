package com.example.boafaqchatbot.controller;

import com.example.boafaqchatbot.entity.LoanRequest;
import com.example.boafaqchatbot.service.LoanRequestService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/loan-requests")
@CrossOrigin(origins = "*")
public class LoanRequestController {

    private final LoanRequestService service;

    public LoanRequestController(LoanRequestService service) {
        this.service = service;
    }

    // ✅ créer demande crédit
    @PostMapping
    public LoanRequest createRequest(@RequestBody LoanRequest request) {
        return service.createRequest(request);
    }

    // ✅ admin voir toutes demandes
    @GetMapping
    public List<LoanRequest> getAllRequests() {
        return service.getAllRequests();
    }

    // ✅ client voir statut demande
    @GetMapping("/{id}")
    public LoanRequest getRequest(@PathVariable Long id) {
        return service.getRequest(id);
    }

    // ✅ admin accepte
    @PutMapping("/{id}/approve")
    public LoanRequest approveRequest(@PathVariable Long id) {
        return service.approveRequest(id);
    }

    // ✅ admin refuse
    @PutMapping("/{id}/reject")
    public LoanRequest rejectRequest(@PathVariable Long id) {
        return service.rejectRequest(id);
    }
}