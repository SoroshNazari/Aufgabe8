package de.hawhamburg.tim.comasys.application.port.in;

import java.util.UUID;

public interface DeleteTalkUseCase {
    void deleteTalk(UUID talkId);
}
