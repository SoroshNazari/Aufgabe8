package de.hawhamburg.tim.comasys.adapter.out.persistence.mapper;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.FeedbackJpaEntity;
import de.hawhamburg.tim.comasys.application.domain.model.Feedback;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface FeedbackMapper {
    FeedbackJpaEntity toEntity(Feedback feedback);

    Feedback toDomain(FeedbackJpaEntity entity);
}
