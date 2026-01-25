package de.hawhamburg.tim.comasys.application.domain.model;

import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class RoomTest {

    @Test
    void shouldCreateRoomSuccessfully() {
        // When
        Room room = Room.create("Main Hall", 500);

        // Then
        assertThat(room).isNotNull();
        assertThat(room.getId()).isNotNull();
        assertThat(room.getName()).isEqualTo("Main Hall");
        assertThat(room.getCapacity()).isEqualTo(500);
    }

    @Test
    void shouldCreateRoomWithSmallCapacity() {
        // When
        Room room = Room.create("Workshop Room", 10);

        // Then
        assertThat(room.getCapacity()).isEqualTo(10);
    }

    @Test
    void shouldCreateRoomWithLargeCapacity() {
        // When
        Room room = Room.create("Auditorium", 2000);

        // Then
        assertThat(room.getCapacity()).isEqualTo(2000);
    }

    @Test
    void shouldGenerateUniqueIds() {
        // When
        Room room1 = Room.create("Room 1", 100);
        Room room2 = Room.create("Room 2", 200);

        // Then
        assertThat(room1.getId()).isNotEqualTo(room2.getId());
    }
}
