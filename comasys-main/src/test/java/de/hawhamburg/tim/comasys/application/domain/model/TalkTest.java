package de.hawhamburg.tim.comasys.application.domain.model;

import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.time.OffsetDateTime;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class TalkTest {

    @Test
    void shouldCreateTalkSuccessfully() {
        // Given
        UUID conferenceId = UUID.randomUUID();
        UUID speakerId = UUID.randomUUID();

        // When
        Talk talk = Talk.create(conferenceId, "Microservices", "Architecture patterns", speakerId, "John Doe", 60);

        // Then
        assertThat(talk).isNotNull();
        assertThat(talk.getId()).isNotNull();
        assertThat(talk.getConferenceId()).isEqualTo(conferenceId);
        assertThat(talk.getTitle()).isEqualTo("Microservices");
        assertThat(talk.getDescription()).isEqualTo("Architecture patterns");
        assertThat(talk.getSpeakerId()).isEqualTo(speakerId);
        assertThat(talk.getDuration()).isEqualTo(Duration.ofMinutes(60));
        assertThat(talk.getStatus()).isEqualTo(TalkStatus.PROPOSED);
    }

    @Test
    void shouldUpdateTalkDetails() {
        // Given
        Talk talk = Talk.create(UUID.randomUUID(), "Old Title", "Old Desc", UUID.randomUUID(), "Speaker", 45);

        // When
        talk.update("New Title", "New Description", "New Speaker", 90);

        // Then
        assertThat(talk.getTitle()).isEqualTo("New Title");
        assertThat(talk.getDescription()).isEqualTo("New Description");
        assertThat(talk.getDuration()).isEqualTo(Duration.ofMinutes(90));
    }

    @Test
    void shouldScheduleTalk() {
        // Given
        Talk talk = Talk.create(UUID.randomUUID(), "Scheduled Talk", "Desc", UUID.randomUUID(), "Speaker", 60);
        UUID roomId = UUID.randomUUID();
        OffsetDateTime startTime = OffsetDateTime.now();

        // When
        talk.schedule(roomId, startTime);

        // Then
        assertThat(talk.getRoomId()).isEqualTo(roomId);
        assertThat(talk.getStartTime()).isEqualTo(startTime);
        assertThat(talk.getEndTime()).isEqualTo(startTime.plusMinutes(60));
        assertThat(talk.getStatus()).isEqualTo(TalkStatus.ACCEPTED);
    }

    @Test
    void shouldUploadSlides() {
        // Given
        Talk talk = Talk.create(UUID.randomUUID(), "Talk", "Desc", UUID.randomUUID(), "Speaker", 45);

        // When
        talk.uploadSlides("https://slides.com/presentation.pdf");

        // Then
        assertThat(talk.getSlideUrl()).isEqualTo("https://slides.com/presentation.pdf");
    }

    @Test
    void shouldCalculateAverageRating() {
        // Given
        Talk talk = Talk.create(UUID.randomUUID(), "Talk", "Desc", UUID.randomUUID(), "Speaker", 45);

        // When
        talk.vote(5);
        talk.vote(4);
        talk.vote(5);

        // Then
        assertThat(talk.getRatingSum()).isEqualTo(14);
        assertThat(talk.getRatingCount()).isEqualTo(3);
        assertThat(talk.getAvgRating()).isEqualTo(14.0 / 3.0);
    }

    @Test
    void shouldReturnZeroWhenNoRatings() {
        // Given
        Talk talk = Talk.create(UUID.randomUUID(), "Talk", "Desc", UUID.randomUUID(), "Speaker", 45);

        // When/Then
        assertThat(talk.getAvgRating()).isEqualTo(0.0);
    }

    @Test
    void shouldThrowExceptionWhenTitleIsEmpty() {
        // When/Then
        assertThatThrownBy(() -> Talk.create(UUID.randomUUID(), "", "Desc", UUID.randomUUID(), "Speaker", 45))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Title cannot be empty");
    }

    @Test
    void shouldThrowExceptionWhenDurationIsZero() {
        // When/Then
        assertThatThrownBy(() -> Talk.create(UUID.randomUUID(), "Title", "Desc", UUID.randomUUID(), "Speaker", 0))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Duration must be positive");
    }

    @Test
    void shouldThrowExceptionWhenDurationIsNegative() {
        // When/Then
        assertThatThrownBy(() -> Talk.create(UUID.randomUUID(), "Title", "Desc", UUID.randomUUID(), "Speaker", -10))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Duration must be positive");
    }

    @Test
    void shouldThrowExceptionWhenConferenceIdIsNull() {
        // When/Then
        assertThatThrownBy(() -> Talk.create(null, "Title", "Desc", UUID.randomUUID(), "Speaker", 45))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Conference ID is required");
    }

    @Test
    void shouldThrowExceptionWhenUpdatingWithEmptyTitle() {
        // Given
        Talk talk = Talk.create(UUID.randomUUID(), "Valid Title", "Desc", UUID.randomUUID(), "Speaker", 45);

        // When/Then
        assertThatThrownBy(() -> talk.update("", "New Desc", "New Speaker", 60))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Title cannot be empty");
    }

    @Test
    void shouldThrowExceptionWhenUpdatingWithZeroDuration() {
        // Given
        Talk talk = Talk.create(UUID.randomUUID(), "Valid Title", "Desc", UUID.randomUUID(), "Speaker", 45);

        // When/Then
        assertThatThrownBy(() -> talk.update("New Title", "New Desc", "New Speaker", 0))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Duration must be positive");
    }
}