package de.hawhamburg.tim.comasys.adapter.out.persistence;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.FeedbackJpaEntity;
import de.hawhamburg.tim.comasys.adapter.out.persistence.mapper.FeedbackMapper;
import de.hawhamburg.tim.comasys.adapter.out.persistence.repository.FeedbackRepository;
import de.hawhamburg.tim.comasys.application.domain.model.Feedback;
import de.hawhamburg.tim.comasys.application.port.out.FeedbackPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class FeedbackPersistenceAdapter implements FeedbackPersistencePort {

    private final FeedbackRepository feedbackRepository;
    private final FeedbackMapper feedbackMapper;

    @Override
    public Feedback save(Feedback feedback) {
        FeedbackJpaEntity entity = feedbackMapper.toEntity(feedback);
        return feedbackMapper.toDomain(feedbackRepository.save(entity));
    }

    @Override
    public List<Feedback> loadByTalkId(UUID talkId) {
        return feedbackRepository.findAllByTalkId(talkId).stream()
                .map(feedbackMapper::toDomain)
                .collect(Collectors.toList());
    }
}
