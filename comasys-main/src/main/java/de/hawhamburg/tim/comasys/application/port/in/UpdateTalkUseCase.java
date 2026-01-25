package de.hawhamburg.tim.comasys.application.port.in;

import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import java.util.UUID;

public interface UpdateTalkUseCase {
    Talk updateTalk(UUID talkId, UpdateTalkCommand command);
}
