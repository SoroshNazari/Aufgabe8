package de.hawhamburg.tim.comasys.adapter.in.web.mapper;

import de.hawhamburg.tim.comasys.adapter.in.web.model.ConferenceDTO;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateConferenceRequest;
import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceCommand;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.time.LocalDate;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class ConferenceWebMapperTest {

    private final ConferenceWebMapper mapper = Mappers.getMapper(ConferenceWebMapper.class);

    @Test
    void shouldMapRequestToCommand() {
        // Given
        CreateConferenceRequest request = new CreateConferenceRequest();
        request.setName("JavaLand 2026");
        request.setStartDate(LocalDate.of(2026, 3, 15));
        request.setEndDate(LocalDate.of(2026, 3, 17));
        request.setLogoUrl("https://example.com/logo.png");
        request.setPrimaryColor("#FF5733");

        // When
        CreateConferenceCommand command = mapper.toCommand(request);

        // Then
        assertThat(command).isNotNull();
        assertThat(command.getName()).isEqualTo("JavaLand 2026");
        assertThat(command.getStartDate()).isEqualTo(LocalDate.of(2026, 3, 15));
        assertThat(command.getEndDate()).isEqualTo(LocalDate.of(2026, 3, 17));
        assertThat(command.getLogoUrl()).isEqualTo("https://example.com/logo.png");
        assertThat(command.getPrimaryColor()).isEqualTo("#FF5733");
    }

    @Test
    void shouldMapConferenceToDTO() {
        // Given
        UUID id = UUID.randomUUID();
        Conference conference = new Conference(
                id,
                "SpringOne",
                LocalDate.of(2026, 5, 10),
                LocalDate.of(2026, 5, 12),
                "logo.png",
                "#0066CC");

        // When
        ConferenceDTO dto = mapper.toDTO(conference);

        // Then
        assertThat(dto).isNotNull();
        assertThat(dto.getId()).isEqualTo(id);
        assertThat(dto.getName()).isEqualTo("SpringOne");
        assertThat(dto.getStartDate()).isEqualTo(LocalDate.of(2026, 5, 10));
        assertThat(dto.getEndDate()).isEqualTo(LocalDate.of(2026, 5, 12));
        assertThat(dto.getLogoUrl()).isEqualTo("logo.png");
        assertThat(dto.getPrimaryColor()).isEqualTo("#0066CC");
    }

    @Test
    void shouldHandleNullRequest() {
        // When
        CreateConferenceCommand command = mapper.toCommand(null);

        // Then
        assertThat(command).isNull();
    }

    @Test
    void shouldHandleNullConference() {
        // When
        ConferenceDTO dto = mapper.toDTO(null);

        // Then
        assertThat(dto).isNull();
    }
}
