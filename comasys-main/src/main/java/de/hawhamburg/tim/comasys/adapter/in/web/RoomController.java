package de.hawhamburg.tim.comasys.adapter.in.web;

import de.hawhamburg.tim.comasys.adapter.in.web.api.RoomsApi;
import de.hawhamburg.tim.comasys.adapter.in.web.mapper.RoomWebMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateRoomRequest;
import de.hawhamburg.tim.comasys.adapter.in.web.model.RoomDTO;
import de.hawhamburg.tim.comasys.application.domain.model.Room;
import de.hawhamburg.tim.comasys.application.port.in.ManageRoomUseCase;
import de.hawhamburg.tim.comasys.application.port.out.RoomPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class RoomController implements RoomsApi {

    private final ManageRoomUseCase manageRoomUseCase;
    private final RoomPersistencePort roomPersistencePort;
    private final RoomWebMapper roomWebMapper;

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RoomDTO> createRoom(CreateRoomRequest request) {
        Room room = manageRoomUseCase.createRoom(request.getName(), request.getCapacity());
        return new ResponseEntity<>(roomWebMapper.toDTO(room), HttpStatus.CREATED);
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteRoom(UUID roomId) {
        manageRoomUseCase.deleteRoom(roomId);
        return ResponseEntity.noContent().build();
    }

    @Override
    public ResponseEntity<List<RoomDTO>> getRooms() {
        List<RoomDTO> dtos = roomPersistencePort.loadAllRooms().stream()
                .map(roomWebMapper::toDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> updateRoom(UUID roomId, CreateRoomRequest request) {
        manageRoomUseCase.updateRoom(roomId, request.getName(), request.getCapacity());
        return ResponseEntity.ok().build();
    }
}
