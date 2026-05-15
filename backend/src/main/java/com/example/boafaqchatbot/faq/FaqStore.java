package com.example.boafaqchatbot.faq;

import com.example.boafaqchatbot.util.TextNorm;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Iterator;
import java.util.List;

@Component
public class FaqStore {

    private final String excelPath;
    private volatile List<FaqItem> items = List.of();

    public FaqStore(@Value("${app.faq.excel-path}") String excelPath) {
        this.excelPath = excelPath;
        reload();
    }

    public List<FaqItem> all() {
        return items;
    }

    public synchronized void reload() {
        try {
            this.items = Collections.unmodifiableList(load());
            System.out.println("✅ FAQ chargée : " + items.size() + " questions");
        } catch (Exception e) {
            System.err.println("❌ Erreur chargement FAQ : " + e.getMessage());
            e.printStackTrace();
            this.items = List.of();
        }
    }

    private List<FaqItem> load() throws Exception {

        ClassPathResource resource = new ClassPathResource(excelPath);

        if (!resource.exists()) {
            throw new IllegalStateException("Fichier Excel introuvable : " + excelPath);
        }

        try (InputStream is = resource.getInputStream();
             Workbook workbook = new XSSFWorkbook(is)) {

            Sheet sheet = workbook.getSheetAt(0);
            Iterator<Row> rows = sheet.iterator();

            if (!rows.hasNext()) {
                return List.of();
            }

            rows.next(); // ignorer header

            List<FaqItem> list = new ArrayList<>();

            DataFormatter formatter = new DataFormatter();

            while (rows.hasNext()) {

                Row row = rows.next();

                String question = formatter.formatCellValue(row.getCell(0)).trim();
                String answer = formatter.formatCellValue(row.getCell(1)).trim();

                if (question.isEmpty() || answer.isEmpty()) {
                    continue;
                }

                String normalized = TextNorm.norm(question);

                list.add(new FaqItem(question, answer, normalized));
            }

            System.out.println("📊 FAQ lues depuis Excel : " + list.size());

            return list;
        }
    }
}