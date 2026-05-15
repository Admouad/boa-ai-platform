package com.example.boafaqchatbot.controller;

import com.example.boafaqchatbot.service.LoanService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/loan")
@CrossOrigin(origins = "*")
public class LoanController {

    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    @GetMapping("/simulate")
    public Map<String, Object> simulate(

            @RequestParam(defaultValue = "10000")
            double salary,

            @RequestParam(defaultValue = "24")
            int months,

            @RequestParam(defaultValue = "immobilier")
            String type,

            @RequestParam(defaultValue = "4.5")
            double rate
    ) {

        return loanService.simulate(
                salary,
                months,
                type,
                rate
        );
    }
}