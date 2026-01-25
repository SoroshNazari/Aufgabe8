package de.hawhamburg.tim.comasys.application.port.in;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;

public interface CreateConferenceUseCase {
    Conference createConference(CreateConferenceCommand command);
}