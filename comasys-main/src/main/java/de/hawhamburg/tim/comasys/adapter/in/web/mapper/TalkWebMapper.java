package de.hawhamburg.tim.comasys.adapter.in.web.mapper;

import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateTalkRequest;
import de.hawhamburg.tim.comasys.adapter.in.web.model.TalkDTO;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkCommand;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.UUID;

import de.hawhamburg.tim.comasys.adapter.in.web.model.TalkDetailDTO;

@Mapper(componentModel = "spring")
public interface TalkWebMapper {

    // Request (JSON Body) + ConferenceId (URL Path) -> Command (App Core)
    CreateTalkCommand toCommand(UUID conferenceId, CreateTalkRequest request);

    de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase.ScheduleTalkCommand toScheduleCommand(
            de.hawhamburg.tim.comasys.adapter.in.web.model.ScheduleTalkRequest request);

    // Domain -> Response (JSON)
    @Mapping(target = "roomName", ignore = true) // Muss im Service oder Adapter nachgeladen werden
    TalkDTO toDTO(Talk talk);

    // Domain -> Detail Response (JSON)
    @Mapping(target = "roomName", ignore = true)
    @Mapping(target = "avgRating", expression = "java((float) talk.getAvgRating())")
    @Mapping(target = "ratingCount", expression = "java(talk.getRatingCount())")
    TalkDetailDTO toDetailDTO(Talk talk);
}