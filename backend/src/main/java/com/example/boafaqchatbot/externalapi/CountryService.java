package com.example.boafaqchatbot.externalapi;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class CountryService {

    private final RestTemplate restTemplate = new RestTemplate();

    private Map getCountryData(String country) {

        try {

            country = translateCountry(country);

            String url = "https://restcountries.com/v3.1/name/" + country;

            List<Map> response = restTemplate.getForObject(url, List.class);

            if (response == null || response.isEmpty()) {
                return null;
            }

            return response.get(0);

        } catch (Exception e) {
            return null;
        }
    }

    // ============================
    // CAPITAL
    // ============================

    public String getCapital(String country) {

        Map data = getCountryData(country);

        if (data == null) {
            return "Pays non trouvé.";
        }

        List capitals = (List) data.get("capital");

        if (capitals == null || capitals.isEmpty()) {
            return "Capitale inconnue.";
        }

        return capitals.get(0).toString();
    }

    // ============================
    // MONNAIE
    // ============================

    public String getCurrency(String country) {

        Map data = getCountryData(country);

        if (data == null) {
            return "Pays non trouvé.";
        }

        Map currencies = (Map) data.get("currencies");

        if (currencies == null || currencies.isEmpty()) {
            return "Monnaie inconnue.";
        }

        Object key = currencies.keySet().iterator().next();

        String code = key.toString();

        Map currencyData = (Map) currencies.get(key);

        String name = currencyData.get("name").toString();

        return name + " (" + code + ")";
    }

    // ============================
    // INFORMATION COMPLETE
    // ============================

    public String getCountryInfo(String country) {

        Map data = getCountryData(country);

        if (data == null) {
            return "Pays non trouvé.";
        }

        Map name = (Map) data.get("name");

        String countryName = name.get("common").toString();

        List capitals = (List) data.get("capital");

        String capital = capitals != null && !capitals.isEmpty()
                ? capitals.get(0).toString()
                : "Inconnue";

        Map currencies = (Map) data.get("currencies");

        Object key = currencies.keySet().iterator().next();

        String currencyCode = key.toString();

        Map currencyData = (Map) currencies.get(key);

        String currencyName = currencyData.get("name").toString();

        long population = ((Number) data.get("population")).longValue();

        String region = data.get("region").toString();

        return "Pays : " + countryName + "\n\n"
                + "Capitale : " + capital + "\n"
                + "Monnaie : " + currencyName + " (" + currencyCode + ")\n"
                + "Population : " + population + "\n"
                + "Région : " + region;
    }

    // ============================
    // TRADUCTION FR → EN
    // ============================

    private String translateCountry(String country) {

        switch (country.toLowerCase()) {

            case "maroc":
                return "morocco";

            case "espagne":
                return "spain";

            case "allemagne":
                return "germany";

            case "japon":
                return "japan";

            case "canada":
                return "canada";

            case "france":
                return "france";

            case "italie":
                return "italy";

            case "suisse":
                return "switzerland";

            default:
                return country;
        }
    }
}