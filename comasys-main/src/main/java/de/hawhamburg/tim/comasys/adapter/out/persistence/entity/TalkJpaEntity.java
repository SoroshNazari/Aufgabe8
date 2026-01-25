package de.hawhamburg.tim.comasys.adapter.out.persistence.entity;

import de.hawhamburg.tim.comasys.application.domain.model.TalkStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Duration;
import java.util.UUID;

@Entity
@Table(name = "talk")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TalkJpaEntity {

    @Id
    private UUID id;

    private UUID conferenceId; // Fremdschlüssel (logisch)
    private String title;
    private String description;
    private UUID speakerId;
    private String speakerName;

    // Hibernate 6 speichert Duration automatisch als Nanosekunden (BigInt) oder
    // Interval
    private Duration duration;

    @Enumerated(EnumType.STRING)
    private TalkStatus status;

    private UUID roomId;
    private java.time.OffsetDateTime startTime;
    private java.time.OffsetDateTime endTime;
    private String slideUrl;

    private int ratingSum;
    private int ratingCount;
}