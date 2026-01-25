package de.hawhamburg.tim.comasys.application.domain.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.UUID;

@Getter
@RequiredArgsConstructor
public class Feedback {
    private final UUID id;
    private final UUID talkId;
    private final int rating;
    private final String comment;

    public static Feedback create(UUID talkId, int rating, String comment) {
        if (rating < 1 || rating > 5)
            throw new IllegalArgumentException("Rating must be between 1 and 5");
        return new Feedback(UUID.randomUUID(), talkId, rating, comment);
    }
}
