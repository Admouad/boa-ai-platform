package com.example.boafaqchatbot.externalapi;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class IbanService {

    private final RestTemplate restTemplate = new RestTemplate();

    public String validateIban(String iban) {

        try {

            String cleanIban = iban.replace(" ", "").toUpperCase();

            String url =
                    "https://openiban.com/validate/"
                            + cleanIban
                            + "?getBIC=true&validateBankCode=true";

            Map response = restTemplate.getForObject(url, Map.class);

            Boolean valid = (Boolean) response.get("valid");

            Map bankData = (Map) response.get("bankData");
            Map checkResults = (Map) response.get("checkResults");

            String country = cleanIban.substring(0, 2);
            int length = cleanIban.length();

            if (valid != null && valid) {

                String bankName = "Inconnu";
                String bic = "Non disponible";

                if (bankData != null) {

                    if (bankData.get("name") != null) {
                        bankName = bankData.get("name").toString();
                    }

                    if (bankData.get("bic") != null) {
                        bic = bankData.get("bic").toString();
                    }
                }

                return "IBAN valide\n\n"
                        + "Pays : " + getCountryName(country) + "\n"
                        + "Banque : " + bankName + "\n"
                        + "BIC : " + bic + "\n"
                        + "Longueur : " + length;

            } else {

                return "IBAN invalide.";

            }

        } catch (Exception e) {

            return "Impossible de vérifier cet IBAN.";

        }
    }

    private String getCountryName(String code) {

        switch (code) {

            case "FR": return "France";
            case "MA": return "Maroc";
            case "DE": return "Allemagne";
            case "ES": return "Espagne";
            case "IT": return "Italie";
            case "GB": return "Royaume-Uni";
            case "NL": return "Pays-Bas";
            case "BE": return "Belgique";
            case "CH": return "Suisse";

            default: return code;

        }
    }

}