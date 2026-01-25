package de.hawhamburg.tim.comasys.application.port.in;

import lombok.Builder;
import lombok.Value;
import java.util.UUID;

@Value
@Builder
public class UpdateTalkCommand {
    String title;
    String description;
    UUID speakerId;
    String speakerName;
    int durationMinutes;
    // Add other fields as needed
}
