package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceCommand;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceUseCase;
import de.hawhamburg.tim.comasys.application.port.in.DeleteConferenceUseCase;
import de.hawhamburg.tim.comasys.application.port.in.UpdateConferenceUseCase;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional // Wichtig: Damit Datenbank-Transaktionen funktionieren
public class ConferenceService implements CreateConferenceUseCase, DeleteConferenceUseCase, UpdateConferenceUseCase {

    private final ConferencePersistencePort conferencePersistencePort;

    @Override
    public Conference createConference(CreateConferenceCommand command) {
        // 1. Domain Objekt erstellen (Business Logik passiert hier)
        Conference newConference = Conference.create(
                command.getName(),
                command.getStartDate(),
                command.getEndDate(),
                command.getLogoUrl(),
                command.getPrimaryColor());

        // 2. Über den Port speichern (wer auch immer dahinter steckt)
        return conferencePersistencePort.save(newConference);
    }

    @Override
    public void deleteConference(UUID conferenceId) {
        conferencePersistencePort.deleteConference(conferenceId);
    }

    @Override
    public Conference updateConference(UUID conferenceId, CreateConferenceCommand command) {
        Conference conference = conferencePersistencePort.loadConference(conferenceId)
                .orElseThrow(() -> new IllegalArgumentException("Conference not found"));

        conference.updateDetails(
                command.getName(),
                command.getStartDate(),
                command.getEndDate(),
                command.getLogoUrl(),
                command.getPrimaryColor());

        return conferencePersistencePort.save(conference);
    }
}