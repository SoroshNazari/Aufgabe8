package de.hawhamburg.tim.comasys.application.domain.model;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class ConferenceTest {

    @Test
    void shouldCreateValidConference() {
        // Arrange
        String name = "Javaland 2026";
        LocalDate start = LocalDate.now().plusDays(10);
        LocalDate end = start.plusDays(2);

        // Act
        Conference conference = Conference.create(name, start, end, "logo.png", "#ffffff");

        // Assert
        assertThat(conference.getId()).isNotNull();
        assertThat(conference.getName()).isEqualTo(name);
        assertThat(conference.getStartDate()).isEqualTo(start);
        assertThat(conference.getEndDate()).isEqualTo(end);
    }

    @Test
    void shouldThrowExceptionWhenEndDateIsBeforeStartDate() {
        // Arrange
        String name = "FailConf";
        LocalDate start = LocalDate.now().plusDays(10);
        LocalDate end = start.minusDays(1); // Ups, Zeitreise!

        // Act & Assert
        assertThatThrownBy(() -> Conference.create(name, start, end, "logo.png", "#ffffff"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("End date cannot be before start date");
    }

    @Test
    void shouldThrowExceptionWhenNameIsEmpty() {
        assertThatThrownBy(() -> Conference.create("", LocalDate.now(), LocalDate.now(), "logo.png", "#ffffff"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Conference name cannot be empty");
    }

    @Test
    void shouldUpdateConferenceDetails() {
        // Arrange
        Conference conf = Conference.create("Old Name", LocalDate.now(), LocalDate.now(), "logo.png", "#ffffff");

        // Act
        conf.updateDetails("New Name", LocalDate.now().plusDays(1), LocalDate.now().plusDays(2), "new_logo.png",
                "#000000");

        // Assert
        assertThat(conf.getName()).isEqualTo("New Name");
    }
}