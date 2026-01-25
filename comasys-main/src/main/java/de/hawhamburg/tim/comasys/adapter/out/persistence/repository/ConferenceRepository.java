package de.hawhamburg.tim.comasys.adapter.out.persistence.repository;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.ConferenceJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ConferenceRepository extends JpaRepository<ConferenceJpaEntity, UUID> {
    // Hier könnten später Methoden wie findByName() rein
}