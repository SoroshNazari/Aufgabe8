package de.hawhamburg.tim.comasys.adapter.out.persistence.repository;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.FeedbackJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface FeedbackRepository extends JpaRepository<FeedbackJpaEntity, UUID> {
    List<FeedbackJpaEntity> findAllByTalkId(UUID talkId);
}
