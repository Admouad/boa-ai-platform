package com.example.boafaqchatbot.service;

import com.example.boafaqchatbot.externalapi.TimeService;
import com.example.boafaqchatbot.faq.FaqItem;
import com.example.boafaqchatbot.faq.FaqStore;
import com.example.boafaqchatbot.history.ChatHistoryService;
import com.example.boafaqchatbot.util.TextNorm;
import com.example.boafaqchatbot.externalapi.CurrencyService;
import com.example.boafaqchatbot.externalapi.IbanService;
import com.example.boafaqchatbot.externalapi.CountryService;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class ChatService {

    private final FaqStore store;
    private final ChatHistoryService history;
    private final CurrencyService currencyService;
    private final IbanService ibanService;
    private final CountryService countryService;
    private final TimeService timeService;

    public ChatService(
            FaqStore store,
            ChatHistoryService history,
            CurrencyService currencyService,
            IbanService ibanService,
            CountryService countryService,
            TimeService timeService
    ) {
        this.store = store;
        this.history = history;
        this.currencyService = currencyService;
        this.ibanService = ibanService;
        this.countryService = countryService;
        this.timeService = timeService;
    }

    public ChatResponse reply(String message, String sessionId) {

        try {

            if (message == null || message.isBlank()) {
                return new ChatResponse(
                        "Veuillez poser une question.",
                        0,
                        null,
                        List.of()
                );
            }

            String user = TextNorm.norm(message);
            String upper = message.toUpperCase();

            // =========================
            // CONVERSION DEVISE
            // =========================

            Pattern convertPattern =
                    Pattern.compile("(\\d+(?:\\.\\d+)?)\\s*([A-Z]{3})\\s*(?:TO|EN)?\\s*([A-Z]{3})");

            Matcher convertMatcher = convertPattern.matcher(upper);

            if (convertMatcher.find()) {

                double amount = Double.parseDouble(convertMatcher.group(1));
                String from = convertMatcher.group(2);
                String to = convertMatcher.group(3);

                String result = currencyService.convert(from, to, amount);

                ChatResponse response = new ChatResponse(
                        result,
                        1,
                        "conversion devise",
                        List.of()
                );

                history.save(message, response.answer(), response.confidence(), sessionId);

                return response;
            }

            // =========================
            // IBAN
            // =========================

            Pattern ibanPattern =
                    Pattern.compile("[A-Z]{2}[0-9]{2}[A-Z0-9]{10,30}");

            Matcher ibanMatcher =
                    ibanPattern.matcher(message.replace(" ", "").toUpperCase());

            if (ibanMatcher.find()) {

                String iban = ibanMatcher.group();

                String result = ibanService.validateIban(iban);

                ChatResponse response = new ChatResponse(
                        result,
                        1,
                        "iban",
                        List.of()
                );

                history.save(message, response.answer(), response.confidence(), sessionId);

                return response;
            }

            // =========================
            // TAUX DE CHANGE
            // =========================

            Pattern ratePattern =
                    Pattern.compile("TAUX\\s+([A-Z]{3})\\s+([A-Z]{3})");

            Matcher rateMatcher = ratePattern.matcher(upper);

            if (rateMatcher.find()) {

                String from = rateMatcher.group(1);
                String to = rateMatcher.group(2);

                String result = currencyService.getExchangeRate(from, to);

                ChatResponse response = new ChatResponse(
                        result,
                        1,
                        "taux devise",
                        List.of()
                );

                history.save(message, response.answer(), response.confidence(), sessionId);

                return response;
            }

            // =========================
            // HEURE
            // =========================

            if (user.contains("heure")) {

                String[] countries = {
                        "maroc","france","espagne","italie","allemagne",
                        "chine","japon","egypte","canada","usa"
                };

                for (String country : countries) {

                    if (user.contains(country)) {

                        String result = timeService.getTimeByCountry(country);

                        ChatResponse response = new ChatResponse(
                                result,
                                1,
                                "heure",
                                List.of()
                        );

                        history.save(message, response.answer(), response.confidence(), sessionId);

                        return response;
                    }
                }
            }

            // =========================
            // FAQ
            // =========================

            for (FaqItem item : store.all()) {

                if (user.contains(item.normalizedQuestion())) {

                    ChatResponse response = new ChatResponse(
                            item.answer(),
                            0.9,
                            item.question(),
                            List.of()
                    );

                    history.save(message, response.answer(), response.confidence(), sessionId);

                    return response;
                }
            }

            ChatResponse response = new ChatResponse(
                    "Je ne peux pas répondre à cette question pour le moment.",
                    0,
                    null,
                    List.of()
            );

            history.save(message, response.answer(), response.confidence(), sessionId);

            return response;

        } catch (Exception e) {

            return new ChatResponse(
                    "Erreur serveur.",
                    0,
                    null,
                    List.of()
            );
        }

    }

    public record ChatResponse(
            String answer,
            double confidence,
            String matchedQuestion,
            List<String> suggestions
    ) {}
}