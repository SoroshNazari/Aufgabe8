package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.Room;
import de.hawhamburg.tim.comasys.application.port.in.ManageRoomUseCase;
import de.hawhamburg.tim.comasys.application.port.out.RoomPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class RoomService implements ManageRoomUseCase {

    private final RoomPersistencePort roomPersistencePort;

    @Override
    public Room createRoom(String name, int capacity) {
        Room room = Room.create(name, capacity);
        return roomPersistencePort.saveRoom(room);
    }

    @Override
    public Room updateRoom(UUID id, String name, int capacity) {
        Room room = roomPersistencePort.loadRoomById(id)
                .orElseThrow(() -> new IllegalArgumentException("Room not found"));

        // Da Room immutable ist (final Felder), erstellen wir einen neuen
        Room updatedRoom = new Room(room.getId(), name, capacity);
        return roomPersistencePort.saveRoom(updatedRoom);
    }

    @Override
    public void deleteRoom(UUID id) {
        roomPersistencePort.deleteRoom(id);
    }
}
