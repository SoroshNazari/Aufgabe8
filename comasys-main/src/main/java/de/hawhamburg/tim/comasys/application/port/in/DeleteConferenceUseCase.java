package de.hawhamburg.tim.comasys.application.port.in;

import java.util.UUID;

public interface DeleteConferenceUseCase {
    void deleteConference(UUID conferenceId);
}
