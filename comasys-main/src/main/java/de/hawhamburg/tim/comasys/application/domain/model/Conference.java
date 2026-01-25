package de.hawhamburg.tim.comasys.application.domain.model;

import lombok.Getter;

import java.time.LocalDate;
import java.util.UUID;

@Getter
public class Conference {

    private final UUID id;
    private String name;
    private LocalDate startDate;
    private LocalDate endDate;

    private String logoUrl;
    private String primaryColor;

    // Konstruktor für Wiederherstellung (Mapping aus DB)
    public Conference(UUID id, String name, LocalDate startDate, LocalDate endDate, String logoUrl,
            String primaryColor) {
        this.id = id;
        this.name = name;
        this.startDate = startDate;
        this.endDate = endDate;
        this.logoUrl = logoUrl;
        this.primaryColor = primaryColor;
        validateState();
    }

    // Factory für neue Konferenzen (Business Use Case)
    public static Conference create(String name, LocalDate startDate, LocalDate endDate, String logoUrl,
            String primaryColor) {
        return new Conference(UUID.randomUUID(), name, startDate, endDate, logoUrl, primaryColor);
    }

    public void updateDetails(String name, LocalDate startDate, LocalDate endDate, String logoUrl,
            String primaryColor) {
        this.name = name;
        this.startDate = startDate;
        this.endDate = endDate;
        this.logoUrl = logoUrl;
        this.primaryColor = primaryColor;
        validateState();
    }

    private void validateState() {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Conference name cannot be empty");
        }
        if (startDate != null && endDate != null && endDate.isBefore(startDate)) {
            throw new IllegalArgumentException("End date cannot be before start date");
        }
    }
}