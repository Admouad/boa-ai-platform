package com.example.boafaqchatbot.nlp;

import org.springframework.stereotype.Component;

@Component
public class IntentDetector {

    public Intent detectIntent(String message) {

        String msg = message.toLowerCase();

        if (msg.contains("taux") || msg.contains("devise")) {
            return Intent.TAUX_DEVISE;
        }

        if (msg.contains("convert") || msg.contains("combien")) {
            return Intent.CONVERSION_DEVISE;
        }

        if (msg.contains("iban")) {
            return Intent.VALIDATION_IBAN;
        }

        if (msg.contains("pays")) {
            return Intent.INFO_PAYS;
        }

        if (msg.contains("heure")) {
            return Intent.TIMEZONE;
        }

        if (msg.contains("agence") || msg.contains("boa")) {
            return Intent.LOCALISATION_AGENCE;
        }

        if (msg.contains("credit") || msg.contains("pret")) {
            return Intent.SIMULATION_CREDIT;
        }

        return Intent.UNKNOWN;
    }
}