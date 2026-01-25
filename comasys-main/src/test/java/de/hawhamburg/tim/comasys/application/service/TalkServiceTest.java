package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.domain.model.Feedback;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.domain.model.TalkStatus;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkCommand;
import de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.UpdateTalkCommand;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.FeedbackPersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.TalkPersistencePort;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.time.Duration;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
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

    @Test
    void shouldCreateTalkWithAllFields() {
        // Arrange
        UUID confId = UUID.randomUUID();
        UUID speakerId = UUID.randomUUID();
        CreateTalkCommand command = new CreateTalkCommand(
                confId,
                "Advanced Spring Boot",
                "Deep dive into Spring Boot internals",
                speakerId,
                "John Doe",
                60);

        Conference conference = new Conference(confId, "JavaConf", LocalDate.now(), LocalDate.now(), "logo.png", "#fff");
        when(conferencePort.loadConference(confId)).thenReturn(Optional.of(conference));
        when(talkPort.saveTalk(any(Talk.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Talk result = service.createTalk(command);

        // Assert
        assertThat(result.getTitle()).isEqualTo("Advanced Spring Boot");
        assertThat(result.getDescription()).isEqualTo("Deep dive into Spring Boot internals");
        assertThat(result.getSpeakerId()).isEqualTo(speakerId);
        assertThat(result.getSpeakerName()).isEqualTo("John Doe");
        assertThat(result.getDuration()).isEqualTo(Duration.ofMinutes(60));
        assertThat(result.getConferenceId()).isEqualTo(confId);
    }

    @Test
    void shouldDeleteTalk() {
        // Arrange
        UUID talkId = UUID.randomUUID();

        // Act
        service.deleteTalk(talkId);

        // Assert
        verify(talkPort).deleteTalk(talkId);
    }

    @Test
    void shouldDeleteTalkOnlyOnce() {
        // Arrange
        UUID talkId = UUID.randomUUID();

        // Act
        service.deleteTalk(talkId);

        // Assert
        verify(talkPort, times(1)).deleteTalk(talkId);
    }

    @Test
    void shouldScheduleTalkSuccessfully() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        UUID roomId = UUID.randomUUID();
        OffsetDateTime startTime = OffsetDateTime.of(2026, 3, 15, 10, 0, 0, 0, ZoneOffset.UTC);

        Talk existingTalk = new Talk(
                talkId,
                UUID.randomUUID(),
                "Test Talk",
                "Description",
                UUID.randomUUID(),
                "Speaker",
                Duration.ofMinutes(45),
                TalkStatus.PROPOSED,
                null,
                null,
                null,
                null,
                0,
                0);

        ScheduleTalkUseCase.ScheduleTalkCommand scheduleCommand =
                ScheduleTalkUseCase.ScheduleTalkCommand.builder()
                        .roomId(roomId)
                        .startTime(startTime)
                        .build();

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.of(existingTalk));
        when(talkPort.saveTalk(any(Talk.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Talk result = service.scheduleTalk(talkId, scheduleCommand);

        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getRoomId()).isEqualTo(roomId);
        assertThat(result.getStartTime()).isEqualTo(startTime);
        assertThat(result.getStatus()).isEqualTo(TalkStatus.ACCEPTED);
        verify(talkPort).saveTalk(any(Talk.class));
    }

    @Test
    void shouldThrowExceptionWhenSchedulingNonExistentTalk() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        ScheduleTalkUseCase.ScheduleTalkCommand scheduleCommand =
                ScheduleTalkUseCase.ScheduleTalkCommand.builder()
                        .roomId(UUID.randomUUID())
                        .startTime(OffsetDateTime.now())
                        .build();

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.scheduleTalk(talkId, scheduleCommand))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Talk not found");

        verify(talkPort, never()).saveTalk(any());
    }

    @Test
    void shouldVoteForTalkSuccessfully() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        Talk existingTalk = new Talk(
                talkId,
                UUID.randomUUID(),
                "Great Talk",
                "Description",
                UUID.randomUUID(),
                "Speaker",
                Duration.ofMinutes(30),
                TalkStatus.PROPOSED,
                null,
                null,
                null,
                null,
                0,
                0);

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.of(existingTalk));
        when(talkPort.saveTalk(any(Talk.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Talk result = service.voteForTalk(talkId, 5);

        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getRatingCount()).isEqualTo(1);
        assertThat(result.getRatingSum()).isEqualTo(5);
        verify(talkPort).saveTalk(any(Talk.class));
    }

    @Test
    void shouldThrowExceptionWhenVotingForNonExistentTalk() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.voteForTalk(talkId, 5))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Talk not found");

        verify(talkPort, never()).saveTalk(any());
    }

    @Test
    void shouldUpdateTalkSuccessfully() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        UUID speakerId = UUID.randomUUID();
        Talk existingTalk = new Talk(
                talkId,
                UUID.randomUUID(),
                "Old Title",
                "Old Description",
                speakerId,
                "Old Speaker",
                Duration.ofMinutes(30),
                TalkStatus.PROPOSED,
                null,
                null,
                null,
                null,
                0,
                0);

        UpdateTalkCommand updateCommand = UpdateTalkCommand.builder()
                .title("New Title")
                .description("New Description")
                .speakerId(speakerId)
                .speakerName("New Speaker")
                .durationMinutes(60)
                .build();

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.of(existingTalk));
        when(talkPort.saveTalk(any(Talk.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Talk result = service.updateTalk(talkId, updateCommand);

        // Assert
        assertThat(result.getTitle()).isEqualTo("New Title");
        assertThat(result.getDescription()).isEqualTo("New Description");
        assertThat(result.getSpeakerName()).isEqualTo("New Speaker");
        assertThat(result.getDuration()).isEqualTo(Duration.ofMinutes(60));
        verify(talkPort).saveTalk(any(Talk.class));
    }

    @Test
    void shouldThrowExceptionWhenUpdatingNonExistentTalk() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        UpdateTalkCommand updateCommand = UpdateTalkCommand.builder()
                .title("Title")
                .description("Desc")
                .speakerId(UUID.randomUUID())
                .speakerName("Speaker")
                .durationMinutes(45)
                .build();

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.updateTalk(talkId, updateCommand))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Talk not found");

        verify(talkPort, never()).saveTalk(any());
    }

    @Test
    void shouldUploadSlidesSuccessfully() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        String slideUrl = "https://slides.example.com/my-presentation.pdf";

        Talk existingTalk = new Talk(
                talkId,
                UUID.randomUUID(),
                "Talk",
                "Description",
                UUID.randomUUID(),
                "Speaker",
                Duration.ofMinutes(45),
                TalkStatus.PROPOSED,
                null,
                null,
                null,
                null,
                0,
                0);

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.of(existingTalk));
        when(talkPort.saveTalk(any(Talk.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Talk result = service.uploadSlides(talkId, slideUrl);

        // Assert
        assertThat(result.getSlideUrl()).isEqualTo(slideUrl);
        verify(talkPort).saveTalk(any(Talk.class));
    }

    @Test
    void shouldThrowExceptionWhenUploadingSlidesToNonExistentTalk() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.uploadSlides(talkId, "https://slides.example.com"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Talk not found");

        verify(talkPort, never()).saveTalk(any());
    }

    @Test
    void shouldGiveFeedbackSuccessfully() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        int rating = 4;
        String comment = "Great presentation!";

        Talk existingTalk = new Talk(
                talkId,
                UUID.randomUUID(),
                "Talk",
                "Description",
                UUID.randomUUID(),
                "Speaker",
                Duration.ofMinutes(45),
                TalkStatus.PROPOSED,
                null,
                null,
                null,
                null,
                0,
                0);

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.of(existingTalk));
        when(feedbackPort.save(any(Feedback.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Feedback result = service.giveFeedback(talkId, rating, comment);

        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getTalkId()).isEqualTo(talkId);
        assertThat(result.getRating()).isEqualTo(rating);
        assertThat(result.getComment()).isEqualTo(comment);
        verify(feedbackPort).save(any(Feedback.class));
    }

    @Test
    void shouldThrowExceptionWhenGivingFeedbackToNonExistentTalk() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.giveFeedback(talkId, 5, "Great!"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Talk not found");

        verify(feedbackPort, never()).save(any());
    }

    @Test
    void shouldAccumulateVotes() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        Talk existingTalk = new Talk(
                talkId,
                UUID.randomUUID(),
                "Popular Talk",
                "Description",
                UUID.randomUUID(),
                "Speaker",
                Duration.ofMinutes(30),
                TalkStatus.PROPOSED,
                null,
                null,
                null,
                null,
                20,  // Already has sum of 20
                5);  // With 5 votes

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.of(existingTalk));
        when(talkPort.saveTalk(any(Talk.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Talk result = service.voteForTalk(talkId, 4);

        // Assert
        assertThat(result.getRatingCount()).isEqualTo(6);
        assertThat(result.getRatingSum()).isEqualTo(24);
    }

    @Test
    void shouldCalculateAverageRating() {
        // Arrange
        UUID talkId = UUID.randomUUID();
        Talk existingTalk = new Talk(
                talkId,
                UUID.randomUUID(),
                "Rated Talk",
                "Description",
                UUID.randomUUID(),
                "Speaker",
                Duration.ofMinutes(30),
                TalkStatus.PROPOSED,
                null,
                null,
                null,
                null,
                15,  // sum
                3);  // count -> avg = 5.0

        when(talkPort.loadTalkById(talkId)).thenReturn(Optional.of(existingTalk));

        // Assert
        assertThat(existingTalk.getAvgRating()).isEqualTo(5.0);
    }

    @Test
    void shouldReturnZeroAverageWhenNoVotes() {
        // Arrange
        Talk talkWithNoVotes = new Talk(
                UUID.randomUUID(),
                UUID.randomUUID(),
                "New Talk",
                "Description",
                UUID.randomUUID(),
                "Speaker",
                Duration.ofMinutes(30),
                TalkStatus.PROPOSED,
                null,
                null,
                null,
                null,
                0,
                0);

        // Assert
        assertThat(talkWithNoVotes.getAvgRating()).isEqualTo(0.0);
    }
}