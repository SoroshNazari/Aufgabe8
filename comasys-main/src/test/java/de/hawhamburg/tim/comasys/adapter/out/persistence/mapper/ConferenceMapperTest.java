package de.hawhamburg.tim.comasys.adapter.out.persistence.mapper;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.ConferenceJpaEntity;
import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.time.LocalDate;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class ConferenceMapperTest {

    private final ConferenceMapper mapper = Mappers.getMapper(ConferenceMapper.class);

    @Test
    void shouldMapDomainToEntity() {
        // Given
        UUID id = UUID.randomUUID();
        Conference conference = new Conference(
                id,
                "Devoxx",
                LocalDate.of(2026, 11, 7),
                LocalDate.of(2026, 11, 11),
                "devoxx-logo.png",
                "#FF6600");

        // When
        ConferenceJpaEntity entity = mapper.toEntity(conference);

        // Then
        assertThat(entity).isNotNull();
        assertThat(entity.getId()).isEqualTo(id);
        assertThat(entity.getName()).isEqualTo("Devoxx");
        assertThat(entity.getStartDate()).isEqualTo(LocalDate.of(2026, 11, 7));
        assertThat(entity.getEndDate()).isEqualTo(LocalDate.of(2026, 11, 11));
        assertThat(entity.getLogoUrl()).isEqualTo("devoxx-logo.png");
        assertThat(entity.getPrimaryColor()).isEqualTo("#FF6600");
    }

    @Test
    void shouldMapEntityToDomain() {
        // Given
        UUID id = UUID.randomUUID();
        ConferenceJpaEntity entity = new ConferenceJpaEntity(
                id,
                "KotlinConf",
                LocalDate.of(2026, 4, 12),
                LocalDate.of(2026, 4, 14),
                "kotlin-logo.png",
                "#7F52FF");

        // When
        Conference conference = mapper.toDomain(entity);

        // Then
        assertThat(conference).isNotNull();
        assertThat(conference.getId()).isEqualTo(id);
        assertThat(conference.getName()).isEqualTo("KotlinConf");
        assertThat(conference.getStartDate()).isEqualTo(LocalDate.of(2026, 4, 12));
        assertThat(conference.getEndDate()).isEqualTo(LocalDate.of(2026, 4, 14));
        assertThat(conference.getLogoUrl()).isEqualTo("kotlin-logo.png");
        assertThat(conference.getPrimaryColor()).isEqualTo("#7F52FF");
    }

    @Test
    void shouldHandleRoundTripMapping() {
        // Given
        UUID id = UUID.randomUUID();
        Conference original = new Conference(
                id,
                "SpringOne",
                LocalDate.of(2026, 9, 1),
                LocalDate.of(2026, 9, 3),
                "spring-logo.png",
                "#6DB33F");

        // When
        ConferenceJpaEntity entity = mapper.toEntity(original);
        Conference roundTrip = mapper.toDomain(entity);

        // Then
        assertThat(roundTrip.getId()).isEqualTo(original.getId());
        assertThat(roundTrip.getName()).isEqualTo(original.getName());
        assertThat(roundTrip.getStartDate()).isEqualTo(original.getStartDate());
        assertThat(roundTrip.getEndDate()).isEqualTo(original.getEndDate());
        assertThat(roundTrip.getLogoUrl()).isEqualTo(original.getLogoUrl());
        assertThat(roundTrip.getPrimaryColor()).isEqualTo(original.getPrimaryColor());
    }

    @Test
    void shouldHandleNullDomain() {
        // When
        ConferenceJpaEntity entity = mapper.toEntity(null);

        // Then
        assertThat(entity).isNull();
    }

    @Test
    void shouldHandleNullEntity() {
        // When
        Conference conference = mapper.toDomain(null);

        // Then
        assertThat(conference).isNull();
    }
}
