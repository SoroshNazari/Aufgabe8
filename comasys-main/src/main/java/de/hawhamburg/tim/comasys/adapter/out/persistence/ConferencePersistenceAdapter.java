package de.hawhamburg.tim.comasys.adapter.out.persistence;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.ConferenceJpaEntity;
import de.hawhamburg.tim.comasys.adapter.out.persistence.mapper.ConferenceMapper;
import de.hawhamburg.tim.comasys.adapter.out.persistence.repository.ConferenceRepository;
import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Component // <--- WICHTIG: Das sagt Spring: "Hier bin ich, nimm mich!"
@RequiredArgsConstructor
public class ConferencePersistenceAdapter implements ConferencePersistencePort {

    private final ConferenceRepository conferenceRepository;
    private final ConferenceMapper conferenceMapper;

    @Override
    public Conference save(Conference conference) {
        // 1. Domain Objekt in JPA Entity wandeln
        ConferenceJpaEntity entity = conferenceMapper.toEntity(conference);

        // 2. Speichern (Hibernate/DB)
        ConferenceJpaEntity savedEntity = conferenceRepository.save(entity);

        // 3. Zurückwandeln in Domain Objekt
        return conferenceMapper.toDomain(savedEntity);
    }

    @Override
    public Optional<Conference> loadConference(UUID id) {
        return conferenceRepository.findById(id)
                .map(conferenceMapper::toDomain);
    }

    @Override
    public List<Conference> loadAllConferences() {
        return conferenceRepository.findAll().stream()
                .map(conferenceMapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteConference(UUID id) {
        conferenceRepository.deleteById(id);
    }
}