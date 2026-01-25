package de.hawhamburg.tim.comasys.application.port.in;

import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import lombok.Builder;
import lombok.Value;

import java.time.OffsetDateTime;
import java.util.UUID;

public interface ScheduleTalkUseCase {
    Talk scheduleTalk(UUID talkId, ScheduleTalkCommand command);

    @Value
    @Builder
    class ScheduleTalkCommand {
        UUID roomId;
        OffsetDateTime startTime;
    }
}
