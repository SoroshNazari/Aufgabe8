package de.hawhamburg.tim.comasys.application.port.in;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import java.util.UUID;

public interface UpdateConferenceUseCase {
    Conference updateConference(UUID conferenceId, CreateConferenceCommand command);
}
