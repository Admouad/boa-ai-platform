package com.example.boafaqchatbot.nlp;

import org.springframework.stereotype.Service;

@Service
public class NlpService {

    private final IntentDetector intentDetector;

    public NlpService(IntentDetector intentDetector) {
        this.intentDetector = intentDetector;
    }

    public Intent detectIntent(String message) {
        return intentDetector.detectIntent(message);
    }
}