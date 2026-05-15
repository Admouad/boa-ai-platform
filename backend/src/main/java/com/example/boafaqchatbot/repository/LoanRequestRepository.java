package com.example.boafaqchatbot.repository;

import com.example.boafaqchatbot.entity.LoanRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoanRequestRepository extends JpaRepository<LoanRequest, Long> {
}