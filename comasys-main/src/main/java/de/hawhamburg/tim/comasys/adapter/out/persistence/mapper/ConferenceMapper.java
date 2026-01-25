package de.hawhamburg.tim.comasys.adapter.out.persistence.mapper;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.ConferenceJpaEntity;
import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring") // WICHTIG: Damit Spring den Mapper als Bean erkennt
public interface ConferenceMapper {

    // Domain -> Entity
    ConferenceJpaEntity toEntity(Conference conference);

    // Entity -> Domain
    Conference toDomain(ConferenceJpaEntity entity);
}