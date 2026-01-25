package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkCommand;
import de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.FeedbackPersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.TalkPersistencePort;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mockito;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class TalkServiceTest {

    private TalkPersistencePort talkPort;
    private ConferencePersistencePort conferencePort;
    private FeedbackPersistencePort feedbackPort;
    private TalkService service;

    @BeforeEach
    void setUp() {
        // Mocks erstellen (Attrappen)
        talkPort = Mockito.mock(TalkPersistencePort.class);
        conferencePort = Mockito.mock(ConferencePersistencePort.class);
        feedbackPort = Mockito.mock(FeedbackPersistencePort.class);

        // Service mit Attrappen füttern
        service = new TalkService(talkPort, conferencePort, feedbackPort);
    }

    @Test
    void shouldCreateTalkSuccessfully() {
        // Arrange
        UUID confId = UUID.randomUUID();
        CreateTalkCommand command = new CreateTalkCommand(confId, "My Talk", "Desc", UUID.randomUUID(), "Speaker", 45);

        // Simulator: "Ja, die Konferenz gibt es!"
        Conference dummyConference = new Conference(confId, "TestConf", LocalDate.now(), LocalDate.now(), "logo.png",
                "#ffffff");
        when(conferencePort.loadConference(confId)).thenReturn(Optional.of(dummyConference));

        // Simulator: "Speichern klappt immer, gib einfach das zurück, was rein kam"
        when(talkPort.saveTalk(any(Talk.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Talk result = service.createTalk(command);

        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getTitle()).isEqualTo("My Talk");

        // WICHTIG: Prüfen, ob saveTalk wirklich aufgerufen wurde
        verify(talkPort).saveTalk(any(Talk.class));
    }

    @Test
    void shouldFailIfConferenceDoesNotExist() {
        // Arrange
        UUID nonExistentConfId = UUID.randomUUID();
        CreateTalkCommand command = new CreateTalkCommand(nonExistentConfId, "My Talk", "Desc", UUID.randomUUID(), "Speaker", 45);

        // Simulator: "Diese Konferenz kenne ich nicht" (Optional.empty)
        when(conferencePort.loadConference(nonExistentConfId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.createTalk(command))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Conference not found");

        // Sicherstellen, dass NICHTS gespeichert wurde
        verify(talkPort, never()).saveTalk(any());
    }
}