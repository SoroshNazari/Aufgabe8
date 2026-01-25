package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceCommand;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mockito;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class ConferenceServiceTest {

    private ConferencePersistencePort persistencePort;
    private ConferenceService service;

    @BeforeEach
    void setUp() {
        // Wir simulieren den Port (keine echte DB!)
        persistencePort = Mockito.mock(ConferencePersistencePort.class);
        service = new ConferenceService(persistencePort);
    }

    @Test
    void shouldCreateAndSaveConference() {
        // Arrange
        CreateConferenceCommand command = new CreateConferenceCommand(
                "Javaland",
                LocalDate.now(),
                LocalDate.now().plusDays(2),
                "logo.png",
                "#ffffff");

        // Wir sagen dem Mock: "Wenn save aufgerufen wird, gib einfach das Argument
        // zurück"
        when(persistencePort.save(any(Conference.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Conference result = service.createConference(command);

        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getName()).isEqualTo("Javaland");

        // WICHTIG: Prüfen, ob der Service wirklich save() am Port aufgerufen hat
        ArgumentCaptor<Conference> captor = ArgumentCaptor.forClass(Conference.class);
        verify(persistencePort).save(captor.capture());

        Conference capturedConference = captor.getValue();
        assertThat(capturedConference.getName()).isEqualTo("Javaland");
    }

    @Test
    void shouldCreateConferenceWithAllFields() {
        // Arrange
        LocalDate startDate = LocalDate.of(2026, 3, 15);
        LocalDate endDate = LocalDate.of(2026, 3, 18);
        CreateConferenceCommand command = new CreateConferenceCommand(
                "Spring One",
                startDate,
                endDate,
                "https://spring.io/logo.png",
                "#6db33f");

        when(persistencePort.save(any(Conference.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Conference result = service.createConference(command);

        // Assert
        assertThat(result.getName()).isEqualTo("Spring One");
        assertThat(result.getStartDate()).isEqualTo(startDate);
        assertThat(result.getEndDate()).isEqualTo(endDate);
        assertThat(result.getLogoUrl()).isEqualTo("https://spring.io/logo.png");
        assertThat(result.getPrimaryColor()).isEqualTo("#6db33f");
    }

    @Test
    void shouldDeleteConference() {
        // Arrange
        UUID conferenceId = UUID.randomUUID();

        // Act
        service.deleteConference(conferenceId);

        // Assert - verify that the persistence port was called with the correct ID
        verify(persistencePort).deleteConference(conferenceId);
    }

    @Test
    void shouldDeleteConferenceOnlyOnce() {
        // Arrange
        UUID conferenceId = UUID.randomUUID();

        // Act
        service.deleteConference(conferenceId);

        // Assert
        verify(persistencePort, times(1)).deleteConference(conferenceId);
    }

    @Test
    void shouldUpdateConferenceSuccessfully() {
        // Arrange
        UUID conferenceId = UUID.randomUUID();
        LocalDate originalStart = LocalDate.of(2026, 1, 1);
        LocalDate originalEnd = LocalDate.of(2026, 1, 3);
        Conference existingConference = new Conference(
                conferenceId,
                "Old Name",
                originalStart,
                originalEnd,
                "old-logo.png",
                "#000000");

        LocalDate newStart = LocalDate.of(2026, 6, 1);
        LocalDate newEnd = LocalDate.of(2026, 6, 5);
        CreateConferenceCommand updateCommand = new CreateConferenceCommand(
                "New Name",
                newStart,
                newEnd,
                "new-logo.png",
                "#ffffff");

        when(persistencePort.loadConference(conferenceId)).thenReturn(Optional.of(existingConference));
        when(persistencePort.save(any(Conference.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Conference result = service.updateConference(conferenceId, updateCommand);

        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getName()).isEqualTo("New Name");
        assertThat(result.getStartDate()).isEqualTo(newStart);
        assertThat(result.getEndDate()).isEqualTo(newEnd);
        assertThat(result.getLogoUrl()).isEqualTo("new-logo.png");
        assertThat(result.getPrimaryColor()).isEqualTo("#ffffff");

        verify(persistencePort).loadConference(conferenceId);
        verify(persistencePort).save(any(Conference.class));
    }

    @Test
    void shouldThrowExceptionWhenUpdatingNonExistentConference() {
        // Arrange
        UUID nonExistentId = UUID.randomUUID();
        CreateConferenceCommand command = new CreateConferenceCommand(
                "Name",
                LocalDate.now(),
                LocalDate.now().plusDays(1),
                "logo.png",
                "#ffffff");

        when(persistencePort.loadConference(nonExistentId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.updateConference(nonExistentId, command))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Conference not found");

        // Verify that save was never called
        verify(persistencePort, never()).save(any());
    }

    @Test
    void shouldPreserveConferenceIdOnUpdate() {
        // Arrange
        UUID conferenceId = UUID.randomUUID();
        Conference existingConference = new Conference(
                conferenceId,
                "Original",
                LocalDate.now(),
                LocalDate.now().plusDays(1),
                "logo.png",
                "#000000");

        CreateConferenceCommand updateCommand = new CreateConferenceCommand(
                "Updated",
                LocalDate.now().plusMonths(1),
                LocalDate.now().plusMonths(1).plusDays(2),
                "new-logo.png",
                "#ffffff");

        when(persistencePort.loadConference(conferenceId)).thenReturn(Optional.of(existingConference));
        when(persistencePort.save(any(Conference.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Conference result = service.updateConference(conferenceId, updateCommand);

        // Assert - ID should remain the same
        assertThat(result.getId()).isEqualTo(conferenceId);
    }
}