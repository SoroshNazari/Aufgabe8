package de.hawhamburg.tim.comasys.adapter.in.web.mapper;

import de.hawhamburg.tim.comasys.adapter.in.web.model.RoomDTO;
import de.hawhamburg.tim.comasys.application.domain.model.Room;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class RoomWebMapperTest {

    private final RoomWebMapper mapper = Mappers.getMapper(RoomWebMapper.class);

    @Test
    void shouldMapRoomToDTO() {
        // Given
        UUID id = UUID.randomUUID();
        Room room = new Room(id, "Main Hall", 500);

        // When
        RoomDTO dto = mapper.toDTO(room);

        // Then
        assertThat(dto).isNotNull();
        assertThat(dto.getId()).isEqualTo(id);
        assertThat(dto.getName()).isEqualTo("Main Hall");
        assertThat(dto.getCapacity()).isEqualTo(500);
    }

    @Test
    void shouldMapRoomWithSmallCapacity() {
        // Given
        UUID id = UUID.randomUUID();
        Room room = new Room(id, "Workshop Room", 20);

        // When
        RoomDTO dto = mapper.toDTO(room);

        // Then
        assertThat(dto).isNotNull();
        assertThat(dto.getId()).isEqualTo(id);
        assertThat(dto.getName()).isEqualTo("Workshop Room");
        assertThat(dto.getCapacity()).isEqualTo(20);
    }

    @Test
    void shouldHandleNullRoom() {
        // When
        RoomDTO dto = mapper.toDTO(null);

        // Then
        assertThat(dto).isNull();
    }
}
