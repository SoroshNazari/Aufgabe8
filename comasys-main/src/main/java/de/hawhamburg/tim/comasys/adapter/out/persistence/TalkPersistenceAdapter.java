package de.hawhamburg.tim.comasys.adapter.out.persistence;

import de.hawhamburg.tim.comasys.adapter.out.persistence.entity.TalkJpaEntity;
import de.hawhamburg.tim.comasys.adapter.out.persistence.mapper.TalkMapper;
import de.hawhamburg.tim.comasys.adapter.out.persistence.repository.TalkRepository;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.port.out.TalkPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class TalkPersistenceAdapter implements TalkPersistencePort {

    private final TalkRepository talkRepository;
    private final TalkMapper talkMapper;

    @Override
    public Talk saveTalk(Talk talk) {
        TalkJpaEntity entity = talkMapper.toEntity(talk);
        TalkJpaEntity saved = talkRepository.save(entity);
        return talkMapper.toDomain(saved);
    }

    @Override
    public List<Talk> loadTalksForConference(UUID conferenceId) {
        return talkRepository.findAllByConferenceId(conferenceId).stream()
                .map(talkMapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public java.util.Optional<Talk> loadTalkById(UUID talkId) {
        return talkRepository.findById(talkId)
                .map(talkMapper::toDomain);
    }

    @Override
    public void deleteTalk(UUID talkId) {
        talkRepository.deleteById(talkId);
    }
}