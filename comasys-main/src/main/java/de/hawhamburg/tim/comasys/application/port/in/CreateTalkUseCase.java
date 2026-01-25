package de.hawhamburg.tim.comasys.application.port.in;

import de.hawhamburg.tim.comasys.application.domain.model.Talk;

public interface CreateTalkUseCase {
    Talk createTalk(CreateTalkCommand command);
}