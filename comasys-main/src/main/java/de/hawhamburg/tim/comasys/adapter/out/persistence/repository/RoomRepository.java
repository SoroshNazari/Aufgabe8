package de.hawhamburg.tim.comasys.adapter.out.persistence.repository;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.RoomJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface RoomRepository extends JpaRepository<RoomJpaEntity, UUID> {
}
