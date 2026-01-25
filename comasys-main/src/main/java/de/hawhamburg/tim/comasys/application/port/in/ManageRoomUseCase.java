package de.hawhamburg.tim.comasys.application.port.in;

import de.hawhamburg.tim.comasys.application.domain.model.Room;
import java.util.UUID;

public interface ManageRoomUseCase {
    Room createRoom(String name, int capacity);

    Room updateRoom(UUID id, String name, int capacity);

    void deleteRoom(UUID id);
}
