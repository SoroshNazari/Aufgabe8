package de.hawhamburg.tim.comasys.adapter.in.web.mapper;

import de.hawhamburg.tim.comasys.adapter.in.web.model.ConferenceDTO;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateConferenceRequest;
import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceCommand;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ConferenceWebMapper {

    // Request (JSON) -> Command (App Core)
    CreateConferenceCommand toCommand(CreateConferenceRequest request);

    // Domain -> Response (JSON)
    @Mapping(target = "startDate", source = "startDate") // MapStruct checkt Date->String meist automatisch, aber explizit ist sicher
    ConferenceDTO toDTO(Conference conference);
}