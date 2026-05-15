package com.example.boafaqchatbot.externalapi;

import org.springframework.stereotype.Service;

import java.time.LocalTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

@Service
public class TimeService {

    private final Map<String, String> countryTimezones = new HashMap<>();

    public TimeService() {

        countryTimezones.put("maroc", "Africa/Casablanca");
        countryTimezones.put("france", "Europe/Paris");
        countryTimezones.put("espagne", "Europe/Madrid");
        countryTimezones.put("italie", "Europe/Rome");
        countryTimezones.put("allemagne", "Europe/Berlin");
        countryTimezones.put("canada", "America/Toronto");
        countryTimezones.put("usa", "America/New_York");
        countryTimezones.put("chine", "Asia/Shanghai");
        countryTimezones.put("japon", "Asia/Tokyo");
        countryTimezones.put("egypte", "Africa/Cairo");

    }

    public String getTimeByCountry(String country) {

        try {

            String timezone = countryTimezones.get(country.toLowerCase());

            if (timezone == null) {
                return "Je ne connais pas ce pays.";
            }

            ZoneId zone = ZoneId.of(timezone);

            LocalTime time = LocalTime.now(zone);

            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("HH:mm");

            String formattedTime = time.format(formatter);

            String city = timezone.split("/")[1].replace("_", " ");

            return "Il est actuellement " + formattedTime + " à " + city + ".";

        } catch (Exception e) {

            return "Impossible de récupérer l'heure.";

        }
    }
}