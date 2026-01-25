package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.Room;
import de.hawhamburg.tim.comasys.application.port.out.RoomPersistencePort;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class RoomServiceTest {

    private RoomPersistencePort persistencePort;
    private RoomService service;

    @BeforeEach
    void setUp() {
        persistencePort = Mockito.mock(RoomPersistencePort.class);
        service = new RoomService(persistencePort);
    }

    @Test
    void shouldCreateRoomSuccessfully() {
        // Arrange
        String name = "Main Hall";
        int capacity = 100;
        when(persistencePort.saveRoom(any(Room.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Room result = service.createRoom(name, capacity);

        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getName()).isEqualTo(name);
        assertThat(result.getCapacity()).isEqualTo(capacity);
        verify(persistencePort).saveRoom(any(Room.class));
    }

    @Test
    void shouldUpdateRoomSuccessfully() {
        // Arrange
        UUID roomId = UUID.randomUUID();
        Room existingRoom = new Room(roomId, "Old Name", 50);
        when(persistencePort.loadRoomById(roomId)).thenReturn(Optional.of(existingRoom));
        when(persistencePort.saveRoom(any(Room.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Room result = service.updateRoom(roomId, "New Name", 75);

        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getId()).isEqualTo(roomId);
        assertThat(result.getName()).isEqualTo("New Name");
        assertThat(result.getCapacity()).isEqualTo(75);
        verify(persistencePort).saveRoom(any(Room.class));
    }

    @Test
    void shouldThrowExceptionWhenUpdatingNonExistentRoom() {
        // Arrange
        UUID roomId = UUID.randomUUID();
        when(persistencePort.loadRoomById(roomId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.updateRoom(roomId, "New Name", 75))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Room not found");
        verify(persistencePort, never()).saveRoom(any());
    }

    @Test
    void shouldDeleteRoomSuccessfully() {
        // Arrange
        UUID roomId = UUID.randomUUID();

        // Act
        service.deleteRoom(roomId);

        // Assert
        verify(persistencePort).deleteRoom(roomId);
    }

    @Test
    void shouldCreateRoomWithDifferentCapacities() {
        // Arrange
        when(persistencePort.saveRoom(any(Room.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Room smallRoom = service.createRoom("Small Room", 10);
        Room largeRoom = service.createRoom("Large Room", 1000);

        // Assert
        assertThat(smallRoom.getCapacity()).isEqualTo(10);
        assertThat(largeRoom.getCapacity()).isEqualTo(1000);
        verify(persistencePort, times(2)).saveRoom(any(Room.class));
    }

    @Test
    void shouldUpdateOnlySpecifiedFields() {
        // Arrange
        UUID roomId = UUID.randomUUID();
        Room existingRoom = new Room(roomId, "Original", 100);
        when(persistencePort.loadRoomById(roomId)).thenReturn(Optional.of(existingRoom));
        when(persistencePort.saveRoom(any(Room.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        Room updated = service.updateRoom(roomId, "Updated", 150);

        // Assert
        assertThat(updated.getId()).isEqualTo(roomId); // ID unchanged
        assertThat(updated.getName()).isEqualTo("Updated");
        assertThat(updated.getCapacity()).isEqualTo(150);
    }
}
