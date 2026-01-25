package de.hawhamburg.tim.comasys.adapter.in.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateConferenceRequest;
import de.hawhamburg.tim.comasys.adapter.out.persistence.repository.ConferenceRepository;
import org.junit.jupiter.api.BeforeEach; // <--- NEU
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders; // <--- NEU
import org.springframework.web.context.WebApplicationContext;
import org.springframework.security.test.context.support.WithMockUser;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

// @AutoConfigureMockMvc <--- RAUS DAMIT, das macht Ärger
@SpringBootTest
class ConferenceControllerIntegrationTest {

    // Wir bauen uns den MockMvc Browser selbst
    private MockMvc mockMvc;

    @Autowired
    private WebApplicationContext webApplicationContext; // <--- Spring Context injecten

    @Autowired
    private ConferenceRepository conferenceRepository;

    @Autowired
    private ObjectMapper objectMapper;

    // Diese Methode baut den MockMvc vor jedem Test neu auf
    @BeforeEach
    void setUp() {
        this.conferenceRepository.deleteAll(); // Clean state
        this.mockMvc = MockMvcBuilders.webAppContextSetup(this.webApplicationContext)
                .apply(springSecurity())
                .build();
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void shouldCreateAndRetrieveConference() throws Exception {
        // 1. Arrange
        CreateConferenceRequest request = new CreateConferenceRequest();
        request.setName("Integration Test Conf");
        request.setStartDate(LocalDate.now().plusDays(10));
        request.setEndDate(LocalDate.now().plusDays(12));

        // 2. Act: POST
        mockMvc.perform(post("/api/v1/conferences")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.name").value("Integration Test Conf"));

        // 3. Assert DB
        assertThat(conferenceRepository.findAll()).hasSize(1);

        // 4. Act: GET
        mockMvc.perform(get("/api/v1/conferences"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name").value("Integration Test Conf"));
    }
}