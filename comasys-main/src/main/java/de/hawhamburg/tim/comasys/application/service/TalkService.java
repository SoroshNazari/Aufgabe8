package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkCommand;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.DeleteTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.VoteForTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.UpdateTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.UploadSlidesUseCase;
import de.hawhamburg.tim.comasys.application.port.in.GiveFeedbackUseCase;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.TalkPersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.FeedbackPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class TalkService
        implements CreateTalkUseCase, DeleteTalkUseCase, ScheduleTalkUseCase, VoteForTalkUseCase, UpdateTalkUseCase,
        UploadSlidesUseCase, GiveFeedbackUseCase {

    private final TalkPersistencePort talkPersistencePort;
    private final ConferencePersistencePort conferencePersistencePort;
    private final FeedbackPersistencePort feedbackPersistencePort;

    @Override
    public Talk createTalk(CreateTalkCommand command) {
        // 1. Prüfen: Gibt es die Konferenz?
        if (conferencePersistencePort.loadConference(command.getConferenceId()).isEmpty()) {
            throw new IllegalArgumentException("Conference not found with ID: " + command.getConferenceId());
        }

        // 2. Erstellen (Domain Logic)
        Talk newTalk = Talk.create(
                command.getConferenceId(),
                command.getTitle(),
                command.getDescription(),
                command.getSpeakerId(),
                command.getSpeakerName(),
                command.getDurationMinutes());

        // 3. Speichern
        return talkPersistencePort.saveTalk(newTalk);
    }

    @Override
    public void deleteTalk(java.util.UUID talkId) {
        talkPersistencePort.deleteTalk(talkId);
    }

    @Override
    public Talk scheduleTalk(java.util.UUID talkId, ScheduleTalkCommand command) {
        Talk talk = talkPersistencePort.loadTalkById(talkId)
                .orElseThrow(() -> new IllegalArgumentException("Talk not found"));

        // Hier könnte man noch prüfen ob der Raum existiert oder ob es Überschneidungen
        // gibt

        talk.schedule(command.getRoomId(), command.getStartTime());

        return talkPersistencePort.saveTalk(talk);
    }

    @Override
    public Talk voteForTalk(java.util.UUID talkId, int score) {
        Talk talk = talkPersistencePort.loadTalkById(talkId)
                .orElseThrow(() -> new IllegalArgumentException("Talk not found"));
        talk.vote(score);
        return talkPersistencePort.saveTalk(talk);
    }

    @Override
    public Talk updateTalk(java.util.UUID talkId,
            de.hawhamburg.tim.comasys.application.port.in.UpdateTalkCommand command) {
        Talk talk = talkPersistencePort.loadTalkById(talkId)
                .orElseThrow(() -> new IllegalArgumentException("Talk not found"));
        talk.update(command.getTitle(), command.getDescription(), command.getSpeakerName(), command.getDurationMinutes());
        return talkPersistencePort.saveTalk(talk);
    }

    @Override
    public Talk uploadSlides(java.util.UUID talkId, String slideUrl) {
        Talk talk = talkPersistencePort.loadTalkById(talkId)
                .orElseThrow(() -> new IllegalArgumentException("Talk not found"));
        talk.uploadSlides(slideUrl);
        return talkPersistencePort.saveTalk(talk);
    }

    @Override
    public de.hawhamburg.tim.comasys.application.domain.model.Feedback giveFeedback(java.util.UUID talkId, int rating,
            String comment) {
        // Prüfen ob Talk existiert
        talkPersistencePort.loadTalkById(talkId)
                .orElseThrow(() -> new IllegalArgumentException("Talk not found"));

        de.hawhamburg.tim.comasys.application.domain.model.Feedback feedback = de.hawhamburg.tim.comasys.application.domain.model.Feedback
                .create(talkId, rating, comment);
        return feedbackPersistencePort.save(feedback);
    }
}