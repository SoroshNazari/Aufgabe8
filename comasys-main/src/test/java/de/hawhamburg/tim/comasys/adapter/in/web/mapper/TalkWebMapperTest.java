package de.hawhamburg.tim.comasys.adapter.in.web.mapper;

import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateTalkRequest;
import de.hawhamburg.tim.comasys.adapter.in.web.model.ScheduleTalkRequest;
import de.hawhamburg.tim.comasys.adapter.in.web.model.TalkDTO;
import de.hawhamburg.tim.comasys.adapter.in.web.model.TalkDetailDTO;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkCommand;
import de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.time.OffsetDateTime;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class TalkWebMapperTest {

    private final TalkWebMapper mapper = Mappers.getMapper(TalkWebMapper.class);

    @Test
    void shouldMapRequestToCommand() {
        // Given
        UUID conferenceId = UUID.randomUUID();
        UUID speakerId = UUID.randomUUID();

        CreateTalkRequest request = new CreateTalkRequest();
        request.setTitle("Reactive Spring");
        request.setDescription("Learn about reactive programming");
        request.setSpeakerId(speakerId);
        request.setDurationMinutes(45);

        // When
        CreateTalkCommand command = mapper.toCommand(conferenceId, request);

        // Then
        assertThat(command).isNotNull();
        assertThat(command.getConferenceId()).isEqualTo(conferenceId);
        assertThat(command.getTitle()).isEqualTo("Reactive Spring");
        assertThat(command.getDescription()).isEqualTo("Learn about reactive programming");
        assertThat(command.getSpeakerId()).isEqualTo(speakerId);
        assertThat(command.getDurationMinutes()).isEqualTo(45);
    }

    @Test
    void shouldMapScheduleRequestToCommand() {
        // Given
        UUID roomId = UUID.randomUUID();
        OffsetDateTime startTime = OffsetDateTime.now();

        ScheduleTalkRequest request = new ScheduleTalkRequest();
        request.setRoomId(roomId);
        request.setStartTime(startTime);

        // When
        ScheduleTalkUseCase.ScheduleTalkCommand command = mapper.toScheduleCommand(request);

        // Then
        assertThat(command).isNotNull();
        assertThat(command.getRoomId()).isEqualTo(roomId);
        assertThat(command.getStartTime()).isEqualTo(startTime);
    }

    @Test
    void shouldMapTalkToDTO() {
        // Given
        UUID conferenceId = UUID.randomUUID();
        Talk talk = Talk.create(conferenceId, "Kotlin Coroutines", "Deep dive", UUID.randomUUID(), "Speaker", 60);

        // When
        TalkDTO dto = mapper.toDTO(talk);

        // Then
        assertThat(dto).isNotNull();
        assertThat(dto.getId()).isEqualTo(talk.getId());
        assertThat(dto.getTitle()).isEqualTo("Kotlin Coroutines");
        assertThat(dto.getStatus()).isNotNull();
    }

    @Test
    void shouldMapTalkToDetailDTO() {
        // Given
        UUID conferenceId = UUID.randomUUID();
        Talk talk = Talk.create(conferenceId, "GraphQL Best Practices", "Advanced patterns", UUID.randomUUID(), "Speaker", 90);

        // When
        TalkDetailDTO dto = mapper.toDetailDTO(talk);

        // Then
        assertThat(dto).isNotNull();
        assertThat(dto.getId()).isEqualTo(talk.getId());
        assertThat(dto.getTitle()).isEqualTo("GraphQL Best Practices");
        assertThat(dto.getDescription()).isEqualTo("Advanced patterns");
    }

    @Test
    void shouldHandleNullTalk() {
        // When
        TalkDTO dto = mapper.toDTO(null);
        TalkDetailDTO detailDTO = mapper.toDetailDTO(null);

        // Then
        assertThat(dto).isNull();
        assertThat(detailDTO).isNull();
    }
}
