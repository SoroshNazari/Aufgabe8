package de.hawhamburg.tim.comasys.adapter.out.persistence.repository;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.TalkJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

// Das Interface erbt von JpaRepository -> Spring Data baut die Implementation automatisch
public interface TalkRepository extends JpaRepository<TalkJpaEntity, UUID> {

    // Spring Data "Magic Method": Baut SQL "SELECT * FROM talk WHERE conference_id = ?"
    List<TalkJpaEntity> findAllByConferenceId(UUID conferenceId);
}