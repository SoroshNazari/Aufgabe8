package de.hawhamburg.tim.comasys.application.domain.model;

import lombok.Getter;

import java.time.Duration;
import java.time.OffsetDateTime;
import java.util.UUID;

@Getter
public class Talk {
    private final UUID id;
    private final UUID conferenceId;
    private String title;
    private String description;
    private UUID speakerId;
    private String speakerName;
    private Duration duration;
    private TalkStatus status;

    private UUID roomId;
    private OffsetDateTime startTime;
    private OffsetDateTime endTime;
    private String slideUrl;

    private int ratingSum;
    private int ratingCount;

    // Konstruktor zum Wiederherstellen (aus DB)
    public Talk(UUID id, UUID conferenceId, String title, String description, UUID speakerId, String speakerName, Duration duration,
            TalkStatus status, UUID roomId, OffsetDateTime startTime, OffsetDateTime endTime, String slideUrl,
            int ratingSum, int ratingCount) {
        this.id = id;
        this.conferenceId = conferenceId;
        this.title = title;
        this.description = description;
        this.speakerId = speakerId;
        this.speakerName = speakerName;
        this.duration = duration;
        this.status = status;
        this.roomId = roomId;
        this.startTime = startTime;
        this.endTime = endTime;
        this.slideUrl = slideUrl;
        this.ratingSum = ratingSum;
        this.ratingCount = ratingCount;
        validate();
    }

    // Factory: Neuen Talk anlegen
    public static Talk create(UUID conferenceId, String title, String description, UUID speakerId, String speakerName,
            Integer durationMinutes) {
        return new Talk(
                UUID.randomUUID(),
                conferenceId,
                title,
                description,
                speakerId,
                speakerName,
                Duration.ofMinutes(durationMinutes),
                TalkStatus.PROPOSED,
                null, null, null, null, 0, 0);
    }

    public void update(String title, String description, String speakerName, Integer durationMinutes) {
        this.title = title;
        this.description = description;
        this.speakerName = speakerName;
        this.duration = Duration.ofMinutes(durationMinutes);
        validate();
    }

    public void schedule(UUID roomId, OffsetDateTime startTime) {
        this.roomId = roomId;
        this.startTime = startTime;
        this.endTime = startTime.plus(duration);
        this.status = TalkStatus.ACCEPTED; // Wenn terminiert, dann akzeptiert
    }

    public void uploadSlides(String slideUrl) {
        this.slideUrl = slideUrl;
    }

    public void vote(int score) {
        this.ratingSum += score;
        this.ratingCount++;
    }

    public double getAvgRating() {
        return ratingCount == 0 ? 0.0 : (double) ratingSum / ratingCount;
    }

    private void validate() {
        if (title == null || title.isBlank())
            throw new IllegalArgumentException("Title cannot be empty");
        if (conferenceId == null)
            throw new IllegalArgumentException("Conference ID is required");
        if (duration == null || duration.isNegative() || duration.isZero())
            throw new IllegalArgumentException("Duration must be positive");
    }
}