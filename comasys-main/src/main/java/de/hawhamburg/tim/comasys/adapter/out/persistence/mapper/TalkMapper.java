package de.hawhamburg.tim.comasys.adapter.out.persistence.mapper;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.TalkJpaEntity;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface TalkMapper {
    TalkJpaEntity toEntity(Talk talk);
    Talk toDomain(TalkJpaEntity entity);
}