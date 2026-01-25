package de.hawhamburg.tim.comasys.adapter.in.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.mapper.TalkWebMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateTalkRequest;
import de.hawhamburg.tim.comasys.adapter.in.web.model.TalkDTO;
import de.hawhamburg.tim.comasys.adapter.in.web.model.TalkDetailDTO;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkCommand;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.DeleteTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.GiveFeedbackUseCase;
import de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.UpdateTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.UploadSlidesUseCase;
import de.hawhamburg.tim.comasys.application.port.in.VoteForTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.out.FeedbackPersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.RoomPersistencePort;
import de.hawhamburg.tim.comasys.application.port.out.TalkPersistencePort;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(TalkController.class)
@AutoConfigureMockMvc(addFilters = false)
class TalkControllerTest {

        @Autowired
        private MockMvc mockMvc;

        @Autowired
        private ObjectMapper objectMapper;

        @MockBean
        private CreateTalkUseCase createTalkUseCase;
        @MockBean
        private UpdateTalkUseCase updateTalkUseCase;
        @MockBean
        private DeleteTalkUseCase deleteTalkUseCase;
        @MockBean
        private ScheduleTalkUseCase scheduleTalkUseCase;
        @MockBean
        private VoteForTalkUseCase voteForTalkUseCase;
        @MockBean
        private UploadSlidesUseCase uploadSlidesUseCase;
        @MockBean
        private GiveFeedbackUseCase giveFeedbackUseCase;
        @MockBean
        private FeedbackPersistencePort feedbackPersistencePort;
        @MockBean
        private TalkPersistencePort talkPersistencePort;
        @MockBean
        private RoomPersistencePort roomPersistencePort;
        @MockBean
        private TalkWebMapper talkWebMapper;

        @Test
        @WithMockUser(roles = "ADMIN")
        void shouldCreateTalk() throws Exception {
                UUID confId = UUID.randomUUID();
                CreateTalkRequest request = new CreateTalkRequest();
                request.setTitle("New Talk");
                request.setDurationMinutes(30);
                request.setSpeakerId(UUID.randomUUID());
                request.setSpeakerName("Speaker Name");
                request.setDescription("Desc");

                Talk talk = Talk.create(confId, "New Talk", "Desc", UUID.randomUUID(), "Speaker", 30);
                TalkDTO dto = new TalkDTO();
                dto.setId(talk.getId());
                dto.setTitle(talk.getTitle());

                when(talkWebMapper.toCommand(any(), any()))
                                .thenReturn(new CreateTalkCommand(confId, "New Talk", "Desc", UUID.randomUUID(), "Speaker", 30));
                when(createTalkUseCase.createTalk(any())).thenReturn(talk);
                when(talkWebMapper.toDTO(any())).thenReturn(dto);

                mockMvc.perform(post("/api/v1/conferences/{conferenceId}/talks", confId)
                                .with(csrf())
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request)))
                                .andExpect(status().isCreated())
                                .andExpect(jsonPath("$.title").value("New Talk"));
        }

        @Test
        @WithMockUser
        void shouldGetTalksForConference() throws Exception {
                UUID confId = UUID.randomUUID();
                Talk talk = Talk.create(confId, "Talk 1", "Desc", UUID.randomUUID(), "Speaker", 30);
                TalkDTO dto = new TalkDTO();
                dto.setId(talk.getId());
                dto.setTitle(talk.getTitle());

                when(talkPersistencePort.loadTalksForConference(confId)).thenReturn(List.of(talk));
                when(talkWebMapper.toDTO(any())).thenReturn(dto);

                mockMvc.perform(get("/api/v1/conferences/{conferenceId}/talks", confId))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$[0].title").value("Talk 1"));
        }

        @Test
        @WithMockUser
        void shouldGetTalkDetails() throws Exception {
                UUID talkId = UUID.randomUUID();
                TalkDetailDTO dto = new TalkDetailDTO();
                dto.setId(talkId);
                dto.setTitle("Talk 1");

                when(talkPersistencePort.loadTalkById(talkId))
                                .thenReturn(Optional.of(Talk.create(UUID.randomUUID(), "Talk 1", "Desc",
                                                UUID.randomUUID(), "Speaker", 30)));
                when(talkWebMapper.toDetailDTO(any())).thenReturn(dto);

                mockMvc.perform(get("/api/v1/talks/{talkId}", talkId))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$.title").value("Talk 1"));
        }

        @Test
        @WithMockUser(roles = "ADMIN")
        void shouldDeleteTalk() throws Exception {
                UUID talkId = UUID.randomUUID();

                mockMvc.perform(delete("/api/v1/talks/{talkId}", talkId)
                                .with(csrf()))
                                .andExpect(status().isNoContent());

                verify(deleteTalkUseCase).deleteTalk(talkId);
        }
}
