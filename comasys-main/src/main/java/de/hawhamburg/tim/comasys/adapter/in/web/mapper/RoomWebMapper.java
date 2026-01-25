package de.hawhamburg.tim.comasys.adapter.in.web.mapper;

import de.hawhamburg.tim.comasys.adapter.in.web.model.RoomDTO;
import de.hawhamburg.tim.comasys.application.domain.model.Room;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface RoomWebMapper {
    RoomDTO toDTO(Room room);
}
