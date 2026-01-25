package de.hawhamburg.tim.comasys.adapter.out.persistence.mapper;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.TalkJpaEntity;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.domain.model.TalkStatus;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.time.Duration;
import java.time.OffsetDateTime;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class TalkMapperTest {

    private final TalkMapper mapper = Mappers.getMapper(TalkMapper.class);

    @Test
    void shouldMapDomainToEntity() {
        // Given
        UUID conferenceId = UUID.randomUUID();
        Talk talk = Talk.create(conferenceId, "Microservices Architecture", "Best practices", UUID.randomUUID(), "Speaker", 60);

        // When
        TalkJpaEntity entity = mapper.toEntity(talk);

        // Then
        assertThat(entity).isNotNull();
        assertThat(entity.getId()).isEqualTo(talk.getId());
        assertThat(entity.getConferenceId()).isEqualTo(conferenceId);
        assertThat(entity.getTitle()).isEqualTo("Microservices Architecture");
        assertThat(entity.getDescription()).isEqualTo("Best practices");
        assertThat(entity.getDuration()).isEqualTo(Duration.ofMinutes(60));
        assertThat(entity.getStatus()).isEqualTo(TalkStatus.PROPOSED);
    }

    @Test
    void shouldMapEntityToDomain() {
        // Given
        UUID id = UUID.randomUUID();
        UUID conferenceId = UUID.randomUUID();
        UUID speakerId = UUID.randomUUID();

        TalkJpaEntity entity = new TalkJpaEntity(
                id,
                conferenceId,
                "Cloud Native Java",
                "Modern cloud development",
                speakerId,
                "Speaker Name",
                Duration.ofMinutes(45),
                TalkStatus.ACCEPTED,
                null,
                null,
                null,
                null,
                0,
                0);

        // When
        Talk talk = mapper.toDomain(entity);

        // Then
        assertThat(talk).isNotNull();
        assertThat(talk.getId()).isEqualTo(id);
        assertThat(talk.getConferenceId()).isEqualTo(conferenceId);
        assertThat(talk.getTitle()).isEqualTo("Cloud Native Java");
        assertThat(talk.getDescription()).isEqualTo("Modern cloud development");
        assertThat(talk.getSpeakerId()).isEqualTo(speakerId);
        assertThat(talk.getDuration()).isEqualTo(Duration.ofMinutes(45));
        assertThat(talk.getStatus()).isEqualTo(TalkStatus.ACCEPTED);
    }

    @Test
    void shouldHandleRoundTripMapping() {
        // Given
        UUID conferenceId = UUID.randomUUID();
        Talk original = Talk.create(conferenceId, "Event Sourcing", "CQRS patterns", UUID.randomUUID(), "Speaker", 90);

        // When
        TalkJpaEntity entity = mapper.toEntity(original);
        Talk roundTrip = mapper.toDomain(entity);

        // Then
        assertThat(roundTrip.getId()).isEqualTo(original.getId());
        assertThat(roundTrip.getTitle()).isEqualTo(original.getTitle());
        assertThat(roundTrip.getDescription()).isEqualTo(original.getDescription());
        assertThat(roundTrip.getDuration()).isEqualTo(original.getDuration());
        assertThat(roundTrip.getStatus()).isEqualTo(original.getStatus());
    }

    @Test
    void shouldHandleNullDomain() {
        // When
        TalkJpaEntity entity = mapper.toEntity(null);

        // Then
        assertThat(entity).isNull();
    }

    @Test
    void shouldHandleNullEntity() {
        // When
        Talk talk = mapper.toDomain(null);

        // Then
        assertThat(talk).isNull();
    }
}
