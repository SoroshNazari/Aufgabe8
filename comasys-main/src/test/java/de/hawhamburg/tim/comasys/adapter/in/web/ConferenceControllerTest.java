package de.hawhamburg.tim.comasys.adapter.in.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.mapper.ConferenceWebMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.model.ConferenceDTO;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateConferenceRequest;
import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceUseCase;
import de.hawhamburg.tim.comasys.application.port.out.ConferencePersistencePort;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ConferenceController.class)
@AutoConfigureMockMvc(addFilters = false)
class ConferenceControllerTest {

        @Autowired
        private MockMvc mockMvc;

        @Autowired
        private ObjectMapper objectMapper;

        @MockBean
        private CreateConferenceUseCase createConferenceUseCase;

        @MockBean
        private ConferencePersistencePort conferencePersistencePort;

        @MockBean
        private ConferenceWebMapper conferenceWebMapper;

        @MockBean
        private de.hawhamburg.tim.comasys.application.port.in.DeleteConferenceUseCase deleteConferenceUseCase;

        @MockBean
        private de.hawhamburg.tim.comasys.application.port.in.UpdateConferenceUseCase updateConferenceUseCase;

        @Test
        @WithMockUser
        void shouldCreateConference() throws Exception {
                CreateConferenceRequest request = new CreateConferenceRequest();
                request.setName("Conf 2026");
                request.setStartDate(LocalDate.now());
                request.setEndDate(LocalDate.now().plusDays(3));

                Conference conference = new Conference(UUID.randomUUID(), "Conf 2026", LocalDate.now(),
                                LocalDate.now().plusDays(3), "logo.png", "#ffffff");
                ConferenceDTO dto = new ConferenceDTO();
                dto.setId(conference.getId());
                dto.setName(conference.getName());

                when(conferenceWebMapper.toCommand(any())).thenReturn(
                                new de.hawhamburg.tim.comasys.application.port.in.CreateConferenceCommand("Conf 2026",
                                                LocalDate.now(), LocalDate.now().plusDays(3), "logo.png", "#ffffff"));
                when(createConferenceUseCase.createConference(any())).thenReturn(conference);
                when(conferenceWebMapper.toDTO(any())).thenReturn(dto);

                mockMvc.perform(post("/api/v1/conferences")
                                .with(csrf())
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(request)))
                                .andExpect(status().isCreated())
                                .andExpect(jsonPath("$.name").value("Conf 2026"));
        }

        @Test
        @WithMockUser
        void shouldGetConferences() throws Exception {
                Conference conference = new Conference(UUID.randomUUID(), "Conf 2026", LocalDate.now(),
                                LocalDate.now().plusDays(3), "logo.png", "#ffffff");
                ConferenceDTO dto = new ConferenceDTO();
                dto.setId(conference.getId());
                dto.setName(conference.getName());

                when(conferencePersistencePort.loadAllConferences()).thenReturn(List.of(conference));
                when(conferenceWebMapper.toDTO(any())).thenReturn(dto);

                mockMvc.perform(get("/api/v1/conferences"))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$[0].name").value("Conf 2026"));
        }
}
