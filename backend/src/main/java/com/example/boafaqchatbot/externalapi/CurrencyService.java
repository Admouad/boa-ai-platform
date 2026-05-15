package com.example.boafaqchatbot.externalapi;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class CurrencyService {

    private final RestTemplate restTemplate = new RestTemplate();

    private Map getRates(String from) {
        String url = "https://open.er-api.com/v6/latest/" + from;
        Map response = restTemplate.getForObject(url, Map.class);
        return (Map) response.get("rates");
    }

    // ✅ API propre pour React
    public Map<String, Object> convertApi(String from, String to, double amount) {

        Map<String, Object> result = new HashMap<>();

        try {
            Map rates = getRates(from);

            if (rates == null || !rates.containsKey(to)) {
                result.put("error", "Devise non supportée");
                return result;
            }

            double rate = Double.parseDouble(rates.get(to).toString());
            double converted = amount * rate;

            result.put("from", from);
            result.put("to", to);
            result.put("amount", amount);
            result.put("rate", rate);
            result.put("result", converted);

        } catch (Exception e) {
            result.put("error", "Erreur API");
        }

        return result;
    }

    public double getRateApi(String from, String to) {
        try {
            Map rates = getRates(from);
            return Double.parseDouble(rates.get(to).toString());
        } catch (Exception e) {
            return 0;
        }
    }

    // 🔴 Garde ces méthodes pour ton chatbot
    public String getExchangeRate(String from, String to) {
        double rate = getRateApi(from, to);
        return "1 " + from + " = " + String.format("%.4f", rate) + " " + to;
    }

    public String convert(String from, String to, double amount) {
        Map<String, Object> data = convertApi(from, to, amount);
        return amount + " " + from + " = " +
                String.format("%.2f", (Double) data.get("result")) + " " + to;
    }
}