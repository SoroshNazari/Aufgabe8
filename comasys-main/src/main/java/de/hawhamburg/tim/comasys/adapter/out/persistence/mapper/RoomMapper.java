package de.hawhamburg.tim.comasys.adapter.out.persistence.mapper;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.RoomJpaEntity;
import de.hawhamburg.tim.comasys.application.domain.model.Room;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface RoomMapper {
    RoomJpaEntity toEntity(Room room);

    Room toDomain(RoomJpaEntity entity);
}
