package de.hawhamburg.tim.comasys.application.port.out;

import de.hawhamburg.tim.comasys.application.domain.model.Room;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface RoomPersistencePort {
    Room saveRoom(Room room);

    Optional<Room> loadRoomById(UUID id);

    List<Room> loadAllRooms();

    void deleteRoom(UUID id);
}
