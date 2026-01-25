package de.hawhamburg.tim.comasys.application.port.in;

import lombok.Getter;

import java.time.LocalDate;

@Getter
public class CreateConferenceCommand {

    private final String name;
    private final LocalDate startDate;
    private final LocalDate endDate;
    private final String logoUrl;
    private final String primaryColor;

    public CreateConferenceCommand(String name, LocalDate startDate, LocalDate endDate, String logoUrl,
            String primaryColor) {
        this.name = name;
        this.startDate = startDate;
        this.endDate = endDate;
        this.logoUrl = logoUrl;
        this.primaryColor = primaryColor;
        validate();
    }

    private void validate() {
        // Fail Fast: Wir lassen gar keinen ungültigen Befehl in unser System
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name must not be empty");
        }
        if (startDate == null || endDate == null) {
            throw new IllegalArgumentException("Dates must not be null");
        }
        // Die Logik "Ende vor Start" ist Business-Logik und gehört ins Domain Model
        // (Conference),
        // aber simple Null-Checks gehören hier hin.
    }
}