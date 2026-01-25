package de.hawhamburg.tim.comasys.application.port.out;

import de.hawhamburg.tim.comasys.application.domain.model.Feedback;
import java.util.List;
import java.util.UUID;

public interface FeedbackPersistencePort {
    Feedback save(Feedback feedback);

    List<Feedback> loadByTalkId(UUID talkId);
}
