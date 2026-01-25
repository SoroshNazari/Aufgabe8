package de.hawhamburg.tim.comasys.adapter.in.web;

import de.hawhamburg.tim.comasys.adapter.in.web.api.ConferencesApi;
import de.hawhamburg.tim.comasys.adapter.in.web.mapper.ConferenceWebMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.model.ConferenceDTO;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateConferenceRequest;
import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceCommand;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceUseCase;
import de.hawhamburg.tim.comasys.application.port.in.DeleteConferenceUseCase;
import de.hawhamburg.tim.comasys.application.port.in.UpdateConferenceUseCase;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort; // Achtung: Eigentlich sollten wir hier einen "GetConferenceUseCase" nutzen, aber für GET (Read-Only) ist direkter Port-Zugriff im simplen Hexagonal manchmal okay (Pragmatismus). Besser wäre ein Query-Handler.
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class ConferenceController implements ConferencesApi {

    private final CreateConferenceUseCase createConferenceUseCase;
    private final DeleteConferenceUseCase deleteConferenceUseCase;
    private final UpdateConferenceUseCase updateConferenceUseCase;
    private final ConferencePersistencePort conferencePersistencePort; // Pragmatische Lösung für GETs
    private final ConferenceWebMapper conferenceWebMapper;

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ConferenceDTO> createConference(CreateConferenceRequest request) {
        // 1. Request -> Command
        CreateConferenceCommand command = conferenceWebMapper.toCommand(request);

        // 2. Use Case ausführen
        Conference createdConference = createConferenceUseCase.createConference(command);

        // 3. Domain -> DTO
        ConferenceDTO responseDTO = conferenceWebMapper.toDTO(createdConference);

        return new ResponseEntity<>(responseDTO, HttpStatus.CREATED);
    }

    @Override
    public ResponseEntity<List<ConferenceDTO>> getConferences() {
        // Hier greifen wir direkt auf den Port zu (Simple Read).
        // In striktem Hexagonal würde man einen "GetConferencesUseCase" bauen.
        List<ConferenceDTO> dtos = conferencePersistencePort.loadAllConferences().stream()
                .map(conferenceWebMapper::toDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteConference(UUID conferenceId) {
        deleteConferenceUseCase.deleteConference(conferenceId);
        return ResponseEntity.noContent().build();
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ConferenceDTO> updateConference(UUID conferenceId, CreateConferenceRequest request) {
        CreateConferenceCommand command = conferenceWebMapper.toCommand(request);
        Conference updatedConference = updateConferenceUseCase.updateConference(conferenceId, command);
        return ResponseEntity.ok(conferenceWebMapper.toDTO(updatedConference));
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> sendNotification(UUID conferenceId,
            de.hawhamburg.tim.comasys.adapter.in.web.model.NotificationRequest request) {
        // Mock: Hier würde man einen Message-Service aufrufen
        System.out.println("Sende Nachricht an alle Attendees der Konferenz " + conferenceId);
        System.out.println("Titel: " + request.getTitle());
        System.out.println("Nachricht: " + request.getMessage());
        return ResponseEntity.accepted().build();
    }
}