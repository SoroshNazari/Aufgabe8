package de.hawhamburg.tim.comasys.adapter.in.web;

import de.hawhamburg.tim.comasys.adapter.in.web.api.TalksApi;
import de.hawhamburg.tim.comasys.adapter.in.web.mapper.TalkWebMapper; // <--- Prüf, ob dieser Import geht!
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateTalkRequest;
import de.hawhamburg.tim.comasys.adapter.in.web.model.TalkDTO;
import de.hawhamburg.tim.comasys.adapter.in.web.model.TalkDetailDTO; // <--- Neu für getTalkDetails
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkCommand;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.out.TalkPersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.RoomPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class TalkController implements TalksApi {

    private final CreateTalkUseCase createTalkUseCase;
    private final de.hawhamburg.tim.comasys.application.port.in.UpdateTalkUseCase updateTalkUseCase;
    private final de.hawhamburg.tim.comasys.application.port.in.DeleteTalkUseCase deleteTalkUseCase;
    private final de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase scheduleTalkUseCase;
    private final de.hawhamburg.tim.comasys.application.port.in.VoteForTalkUseCase voteForTalkUseCase;
    private final de.hawhamburg.tim.comasys.application.port.in.UploadSlidesUseCase uploadSlidesUseCase;
    private final de.hawhamburg.tim.comasys.application.port.in.GiveFeedbackUseCase giveFeedbackUseCase;
    private final de.hawhamburg.tim.comasys.application.port.out.FeedbackPersistencePort feedbackPersistencePort;
    private final TalkPersistencePort talkPersistencePort;
    private final RoomPersistencePort roomPersistencePort;
    private final TalkWebMapper talkWebMapper;

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TalkDTO> createTalk(UUID conferenceId, CreateTalkRequest request) {
        CreateTalkCommand command = talkWebMapper.toCommand(conferenceId, request);
        Talk createdTalk = createTalkUseCase.createTalk(command);
        TalkDTO dto = talkWebMapper.toDTO(createdTalk);
        enrichDTOWithRoomName(dto, createdTalk);
        return new ResponseEntity<>(dto, HttpStatus.CREATED);
    }

    @Override
    public ResponseEntity<List<TalkDTO>> getTalksForConference(UUID conferenceId) {
        List<TalkDTO> dtos = talkPersistencePort.loadTalksForConference(conferenceId).stream()
                .map(talk -> {
                    TalkDTO dto = talkWebMapper.toDTO(talk);
                    enrichDTOWithRoomName(dto, talk);
                    return dto;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @Override
    public ResponseEntity<TalkDetailDTO> getTalkDetails(UUID talkId) {
        return talkPersistencePort.loadTalkById(talkId)
                .map(talk -> {
                    TalkDetailDTO dto = talkWebMapper.toDetailDTO(talk);
                    enrichDetailDTOWithRoomName(dto, talk);
                    // Slide Protection Logic
                    org.springframework.security.core.Authentication auth = org.springframework.security.core.context.SecurityContextHolder
                            .getContext().getAuthentication();
                    boolean hasAccess = auth != null && auth.getAuthorities().stream()
                            .anyMatch(a -> a.getAuthority().equals("ROLE_ATTENDEE")
                                    || a.getAuthority().equals("ROLE_ADMIN")
                                    || a.getAuthority().equals("ROLE_SPEAKER"));

                    if (!hasAccess) {
                        dto.setSlideUrl(null); // Verstecke Slides für nicht-Attendees
                    }
                    return dto;
                })
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Override
    @PreAuthorize("hasRole('ADMIN') or hasRole('SPEAKER')")
    public ResponseEntity<TalkDTO> updateTalk(UUID talkId, CreateTalkRequest createTalkRequest) {
        de.hawhamburg.tim.comasys.application.port.in.UpdateTalkCommand command = de.hawhamburg.tim.comasys.application.port.in.UpdateTalkCommand
                .builder()
                .title(createTalkRequest.getTitle())
                .description(createTalkRequest.getDescription())
                .speakerId(createTalkRequest.getSpeakerId())
                .speakerName(createTalkRequest.getSpeakerName())
                .durationMinutes(createTalkRequest.getDurationMinutes())
                .build();

        Talk updatedTalk = updateTalkUseCase.updateTalk(talkId, command);
        TalkDTO dto = talkWebMapper.toDTO(updatedTalk);
        enrichDTOWithRoomName(dto, updatedTalk);
        return ResponseEntity.ok(dto);
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTalk(UUID talkId) {
        deleteTalkUseCase.deleteTalk(talkId);
        return ResponseEntity.noContent().build();
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TalkDTO> scheduleTalk(UUID talkId,
            de.hawhamburg.tim.comasys.adapter.in.web.model.ScheduleTalkRequest scheduleTalkRequest) {
        de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase.ScheduleTalkCommand command = talkWebMapper
                .toScheduleCommand(scheduleTalkRequest);
        Talk scheduledTalk = scheduleTalkUseCase.scheduleTalk(talkId, command);
        TalkDTO dto = talkWebMapper.toDTO(scheduledTalk);
        enrichDTOWithRoomName(dto, scheduledTalk);
        return ResponseEntity.ok(dto);
    }

    @Override
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<TalkDetailDTO> voteTalk(UUID talkId,
            de.hawhamburg.tim.comasys.adapter.in.web.model.VoteTalkRequest voteTalkRequest) {
        Talk votedTalk = voteForTalkUseCase.voteForTalk(talkId, voteTalkRequest.getScore());
        TalkDetailDTO dto = talkWebMapper.toDetailDTO(votedTalk);
        enrichDetailDTOWithRoomName(dto, votedTalk);
        return ResponseEntity.ok(dto);
    }

    @Override
    @PreAuthorize("hasRole('SPEAKER') or hasRole('ADMIN')")
    public ResponseEntity<TalkDetailDTO> uploadSlides(UUID talkId,
            org.springframework.web.multipart.MultipartFile file) {
        // Mock: Datei speichern würden wir hier tun, wir nehmen einfach den Namen als
        // URL
        String slideUrl = "/uploads/" + file.getOriginalFilename();
        Talk talk = uploadSlidesUseCase.uploadSlides(talkId, slideUrl);
        TalkDetailDTO dto = talkWebMapper.toDetailDTO(talk);
        enrichDetailDTOWithRoomName(dto, talk);
        return ResponseEntity.ok(dto);
    }

    @Override
    public ResponseEntity<List<de.hawhamburg.tim.comasys.adapter.in.web.model.FeedbackDTO>> getFeedbacks(UUID talkId) {
        List<de.hawhamburg.tim.comasys.application.domain.model.Feedback> feedbacks = feedbackPersistencePort.loadByTalkId(talkId);
        List<de.hawhamburg.tim.comasys.adapter.in.web.model.FeedbackDTO> dtos = feedbacks.stream()
                .map(f -> {
                    de.hawhamburg.tim.comasys.adapter.in.web.model.FeedbackDTO dto = new de.hawhamburg.tim.comasys.adapter.in.web.model.FeedbackDTO();
                    dto.setId(f.getId());
                    dto.setTalkId(f.getTalkId());
                    dto.setRating(f.getRating());
                    dto.setComment(f.getComment());
                    return dto;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @Override
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<Void> giveFeedback(UUID talkId,
            de.hawhamburg.tim.comasys.adapter.in.web.model.FeedbackRequest feedbackRequest) {
        giveFeedbackUseCase.giveFeedback(talkId, feedbackRequest.getRating(), feedbackRequest.getComment());
        return new ResponseEntity<>(HttpStatus.CREATED);
    }

    private void enrichDTOWithRoomName(TalkDTO dto, Talk talk) {
        if (talk.getRoomId() != null) {
            roomPersistencePort.loadRoomById(talk.getRoomId())
                    .ifPresent(room -> dto.setRoomName(room.getName()));
        }
        // Speaker name kommt jetzt direkt aus dem Talk-Objekt - immer setzen wenn vorhanden
        if (talk.getSpeakerName() != null && !talk.getSpeakerName().isEmpty()) {
            dto.setSpeakerName(talk.getSpeakerName());
        } else if (dto.getSpeakerName() == null || dto.getSpeakerName().isEmpty()) {
            dto.setSpeakerName("Speaker");
        }
    }

    private void enrichDetailDTOWithRoomName(TalkDetailDTO dto, Talk talk) {
        if (talk.getRoomId() != null) {
            roomPersistencePort.loadRoomById(talk.getRoomId())
                    .ifPresent(room -> dto.setRoomName(room.getName()));
        }
        // Speaker name kommt jetzt direkt aus dem Talk-Objekt - immer setzen wenn vorhanden
        if (talk.getSpeakerName() != null && !talk.getSpeakerName().isEmpty()) {
            dto.setSpeakerName(talk.getSpeakerName());
        } else if (dto.getSpeakerName() == null || dto.getSpeakerName().isEmpty()) {
            dto.setSpeakerName("Speaker");
        }
    }
}