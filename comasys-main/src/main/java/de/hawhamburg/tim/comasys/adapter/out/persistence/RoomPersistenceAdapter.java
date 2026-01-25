package de.hawhamburg.tim.comasys.adapter.out.persistence;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.RoomJpaEntity;
import de.hawhamburg.tim.comasys.adapter.out.persistence.mapper.RoomMapper;
import de.hawhamburg.tim.comasys.adapter.out.persistence.repository.RoomRepository;
import de.hawhamburg.tim.comasys.application.domain.model.Room;
import de.hawhamburg.tim.comasys.application.port.out.RoomPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class RoomPersistenceAdapter implements RoomPersistencePort {

    private final RoomRepository roomRepository;
    private final RoomMapper roomMapper;

    @Override
    public Room saveRoom(Room room) {
        RoomJpaEntity entity = roomMapper.toEntity(room);
        RoomJpaEntity savedEntity = roomRepository.save(entity);
        return roomMapper.toDomain(savedEntity);
    }

    @Override
    public Optional<Room> loadRoomById(UUID id) {
        return roomRepository.findById(id).map(roomMapper::toDomain);
    }

    @Override
    public List<Room> loadAllRooms() {
        return roomRepository.findAll().stream()
                .map(roomMapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteRoom(UUID id) {
        roomRepository.deleteById(id);
    }
}
