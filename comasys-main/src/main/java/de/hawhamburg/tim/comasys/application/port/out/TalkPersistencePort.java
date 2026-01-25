package de.hawhamburg.tim.comasys.application.port.out;

import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import java.util.List;
import java.util.UUID;

import java.util.Optional;

public interface TalkPersistencePort {
    Talk saveTalk(Talk talk);

    List<Talk> loadTalksForConference(UUID conferenceId);

    Optional<Talk> loadTalkById(UUID talkId);

    void deleteTalk(UUID talkId);
}