package com.example.boafaqchatbot.controller;

import com.example.boafaqchatbot.externalapi.CurrencyService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/currency")
@CrossOrigin(origins = "*")
public class CurrencyController {

    private final CurrencyService currencyService;

    public CurrencyController(CurrencyService currencyService) {
        this.currencyService = currencyService;
    }

    @GetMapping("/convert")
    public Map<String, Object> convert(
            @RequestParam String from,
            @RequestParam String to,
            @RequestParam double amount
    ) {
        return currencyService.convertApi(from, to, amount);
    }

    @GetMapping("/rate")
    public double getRate(
            @RequestParam String from,
            @RequestParam String to
    ) {
        return currencyService.getRateApi(from, to);
    }
}