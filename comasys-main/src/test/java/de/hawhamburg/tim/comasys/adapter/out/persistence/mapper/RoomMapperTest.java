package de.hawhamburg.tim.comasys.adapter.out.persistence.mapper;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.RoomJpaEntity;
import de.hawhamburg.tim.comasys.application.domain.model.Room;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class RoomMapperTest {

    private final RoomMapper mapper = Mappers.getMapper(RoomMapper.class);

    @Test
    void shouldMapDomainToEntity() {
        // Given
        UUID id = UUID.randomUUID();
        Room room = new Room(id, "Auditorium A", 300);

        // When
        RoomJpaEntity entity = mapper.toEntity(room);

        // Then
        assertThat(entity).isNotNull();
        assertThat(entity.getId()).isEqualTo(id);
        assertThat(entity.getName()).isEqualTo("Auditorium A");
        assertThat(entity.getCapacity()).isEqualTo(300);
    }

    @Test
    void shouldMapEntityToDomain() {
        // Given
        UUID id = UUID.randomUUID();
        RoomJpaEntity entity = new RoomJpaEntity(id, "Workshop Room 1", 25);

        // When
        Room room = mapper.toDomain(entity);

        // Then
        assertThat(room).isNotNull();
        assertThat(room.getId()).isEqualTo(id);
        assertThat(room.getName()).isEqualTo("Workshop Room 1");
        assertThat(room.getCapacity()).isEqualTo(25);
    }

    @Test
    void shouldHandleRoundTripMapping() {
        // Given
        UUID id = UUID.randomUUID();
        Room original = new Room(id, "Conference Hall", 500);

        // When
        RoomJpaEntity entity = mapper.toEntity(original);
        Room roundTrip = mapper.toDomain(entity);

        // Then
        assertThat(roundTrip.getId()).isEqualTo(original.getId());
        assertThat(roundTrip.getName()).isEqualTo(original.getName());
        assertThat(roundTrip.getCapacity()).isEqualTo(original.getCapacity());
    }

    @Test
    void shouldHandleNullDomain() {
        // When
        RoomJpaEntity entity = mapper.toEntity(null);

        // Then
        assertThat(entity).isNull();
    }

    @Test
    void shouldHandleNullEntity() {
        // When
        Room room = mapper.toDomain(null);

        // Then
        assertThat(room).isNull();
    }
}
