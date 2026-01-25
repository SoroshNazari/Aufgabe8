package de.hawhamburg.tim.comasys.application.port.in;

import lombok.Getter;
import java.util.UUID;

@Getter
public class CreateTalkCommand {
    private final UUID conferenceId;
    private final String title;
    private final String description;
    private final UUID speakerId;
    private final String speakerName;
    private final Integer durationMinutes;

    public CreateTalkCommand(UUID conferenceId, String title, String description, UUID speakerId, String speakerName, Integer durationMinutes) {
        this.conferenceId = conferenceId;
        this.title = title;
        this.description = description;
        this.speakerId = speakerId;
        this.speakerName = speakerName;
        this.durationMinutes = durationMinutes;
        // Simple Validierung
        if (conferenceId == null) throw new IllegalArgumentException("Conference ID required");
        if (title == null || title.isBlank()) throw new IllegalArgumentException("Title required");
    }
}