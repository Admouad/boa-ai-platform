package com.example.boafaqchatbot.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class LoanService {

    public Map<String, Object> simulate(

            double salary,
            int months,
            String type,
            double rate
    ) {

        Map<String, Object> result = new HashMap<>();

        double annualRate;

        double ratio;

        int minMonths;

        int maxMonths;

        double maxLoan;

        // 🔥 NOUVEAU
        double minRate;

        double maxRate;

        switch (type.toLowerCase()) {

            case "immobilier":

                annualRate = rate;

                ratio = 0.40;

                minMonths = 60;

                maxMonths = 300;

                maxLoan = 2000000;

                // 🔥 LIMITES TAUX
                minRate = 2;

                maxRate = 8;

                break;

            case "auto":

                annualRate = rate;

                ratio = 0.35;

                minMonths = 12;

                maxMonths = 84;

                maxLoan = 500000;

                // 🔥 LIMITES TAUX
                minRate = 3;

                maxRate = 12;

                break;

            case "consommation":

                annualRate = rate;

                ratio = 0.30;

                minMonths = 6;

                maxMonths = 60;

                maxLoan = 200000;

                // 🔥 LIMITES TAUX
                minRate = 4;

                maxRate = 15;

                break;

            default:

                annualRate = rate;

                ratio = 0.33;

                minMonths = 6;

                maxMonths = 120;

                maxLoan = 300000;

                minRate = 2;

                maxRate = 15;
        }

        // =========================================
        // VALIDATION TAUX
        // =========================================

        if (annualRate < minRate || annualRate > maxRate) {

            result.put(
                    "error",
                    "Taux autorisé : "
                            + minRate
                            + "% à "
                            + maxRate
                            + "%"
            );

            return result;
        }

        // =========================================
        // VALIDATION DUREE
        // =========================================

        if (months < minMonths || months > maxMonths) {

            result.put(
                    "error",
                    "Durée autorisée : "
                            + minMonths
                            + " à "
                            + maxMonths
                            + " mois"
            );

            return result;
        }

        // =========================================
        // CALCULS
        // =========================================

        double monthlyPayment = salary * ratio;

        double monthlyRate = annualRate / 100 / 12;

        double loanAmount =
                monthlyPayment *
                        (1 - Math.pow(1 + monthlyRate, -months))
                        / monthlyRate;

        // =========================================
        // PLAFOND CREDIT
        // =========================================

        if (loanAmount > maxLoan) {

            loanAmount = maxLoan;
        }

        double totalPaid = monthlyPayment * months;

        double interest = totalPaid - loanAmount;

        // =========================================
        // RESULTATS
        // =========================================

        result.put("salary", salary);

        result.put("ratio", ratio * 100);

        result.put("maxMonthly", monthlyPayment);

        result.put("annualRate", annualRate);

        result.put("loanAmount", loanAmount);

        result.put("totalPaid", totalPaid);

        result.put("interest", interest);

        result.put("type", type);

        result.put("minMonths", minMonths);

        result.put("maxMonths", maxMonths);

        result.put("maxLoan", maxLoan);

        // 🔥 NOUVEAU
        result.put("minRate", minRate);

        result.put("maxRate", maxRate);

        return result;
    }
}