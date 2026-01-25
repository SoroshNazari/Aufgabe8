package de.hawhamburg.tim.comasys.adapter.in.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.mapper.RoomWebMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateRoomRequest;
import de.hawhamburg.tim.comasys.adapter.in.web.model.RoomDTO;
import de.hawhamburg.tim.comasys.application.domain.model.Room;
import de.hawhamburg.tim.comasys.application.port.in.ManageRoomUseCase;
import de.hawhamburg.tim.comasys.application.port.out.RoomPersistencePort;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(RoomController.class)
@AutoConfigureMockMvc(addFilters = false) // Disable security for unit tests to focus on controller logic
class RoomControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private ManageRoomUseCase manageRoomUseCase;

    @MockBean
    private RoomPersistencePort roomPersistencePort;

    @MockBean
    private RoomWebMapper roomWebMapper;

    @Test
    @WithMockUser
    void shouldCreateRoom() throws Exception {
        CreateRoomRequest request = new CreateRoomRequest();
        request.setName("Room 1");
        request.setCapacity(20);

        Room room = new Room(UUID.randomUUID(), "Room 1", 20);
        RoomDTO dto = new RoomDTO();
        dto.setId(room.getId());
        dto.setName(room.getName());
        dto.setCapacity(room.getCapacity());

        when(manageRoomUseCase.createRoom(any(), anyInt())).thenReturn(room);
        when(roomWebMapper.toDTO(any())).thenReturn(dto);

        mockMvc.perform(post("/api/v1/rooms")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Room 1"))
                .andExpect(jsonPath("$.capacity").value(20));

        verify(manageRoomUseCase).createRoom("Room 1", 20);
    }

    @Test
    @WithMockUser
    void shouldGetRooms() throws Exception {
        Room room = new Room(UUID.randomUUID(), "Room 1", 20);
        RoomDTO dto = new RoomDTO();
        dto.setId(room.getId());
        dto.setName(room.getName());
        dto.setCapacity(room.getCapacity());

        when(roomPersistencePort.loadAllRooms()).thenReturn(List.of(room));
        when(roomWebMapper.toDTO(any())).thenReturn(dto);

        mockMvc.perform(get("/api/v1/rooms"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Room 1"));
    }

    @Test
    @WithMockUser
    void shouldUpdateRoom() throws Exception {
        UUID roomId = UUID.randomUUID();
        CreateRoomRequest request = new CreateRoomRequest();
        request.setName("Updated Room");
        request.setCapacity(30);

        mockMvc.perform(put("/api/v1/rooms/{roomId}", roomId)
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());

        verify(manageRoomUseCase).updateRoom(eq(roomId), eq("Updated Room"), eq(30));
    }

    @Test
    @WithMockUser
    void shouldDeleteRoom() throws Exception {
        UUID roomId = UUID.randomUUID();

        mockMvc.perform(delete("/api/v1/rooms/{roomId}", roomId)
                .with(csrf()))
                .andExpect(status().isNoContent());

        verify(manageRoomUseCase).deleteRoom(roomId);
    }
}
