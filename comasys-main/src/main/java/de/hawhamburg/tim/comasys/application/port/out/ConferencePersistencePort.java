package de.hawhamburg.tim.comasys.application.port.out;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ConferencePersistencePort {
    Conference save(Conference conference);

    Optional<Conference> loadConference(UUID id);

    List<Conference> loadAllConferences();

    void deleteConference(UUID id);
}