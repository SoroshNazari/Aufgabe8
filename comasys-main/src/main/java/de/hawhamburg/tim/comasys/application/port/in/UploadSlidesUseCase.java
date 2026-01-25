package de.hawhamburg.tim.comasys.application.port.in;

import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import java.util.UUID;

public interface UploadSlidesUseCase {
    Talk uploadSlides(UUID talkId, String slideUrl);
}
