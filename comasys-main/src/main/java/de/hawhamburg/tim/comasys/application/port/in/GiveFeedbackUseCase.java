package de.hawhamburg.tim.comasys.application.port.in;

import de.hawhamburg.tim.comasys.application.domain.model.Feedback;
import java.util.UUID;

public interface GiveFeedbackUseCase {
    Feedback giveFeedback(UUID talkId, int rating, String comment);
}
