package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceCommand;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mockito;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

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
}