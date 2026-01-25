package de.hawhamburg.tim.comasys.adapter.in.web;

import de.hawhamburg.tim.comasys.adapter.in.web.api.UsersApi;
import de.hawhamburg.tim.comasys.adapter.in.web.mapper.UserWebMapper;
import de.hawhamburg.tim.comasys.adapter.in.web.model.CreateUserRequest;
import de.hawhamburg.tim.comasys.adapter.in.web.model.UserDTO;
import de.hawhamburg.tim.comasys.application.domain.model.User;
import de.hawhamburg.tim.comasys.application.domain.model.UserRole;
import de.hawhamburg.tim.comasys.application.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class UserController implements UsersApi {

    private final UserService userService;
    private final UserWebMapper userWebMapper;

    @Override
    public ResponseEntity<UserDTO> createUser(CreateUserRequest request) {
        try {
            // Convert RoleEnum to UserRole
            UserRole role = convertRoleEnumToUserRole(request.getRole());
            
            // Create user
            User user = userService.createUser(
                request.getUsername(),
                request.getPassword(),
                request.getEmail(),
                role,
                request.getFirstName(),
                request.getLastName(),
                request.getBio(),
                request.getOrganization()
            );

            // Convert to DTO
            UserDTO dto = userWebMapper.toDTO(user);
            return new ResponseEntity<>(dto, HttpStatus.CREATED);
        } catch (IllegalArgumentException e) {
            // Return error message in response body
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(null); // Could return ErrorResponse here if needed
        } catch (Exception e) {
            // Log and return 500 for unexpected errors
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    private UserRole convertRoleEnumToUserRole(CreateUserRequest.RoleEnum roleEnum) {
        return switch (roleEnum) {
            case ADMIN -> UserRole.ADMIN_ORGANIZER;
            case SPEAKER -> UserRole.SPEAKER;
            case ATTENDEE -> UserRole.ATTENDEE;
        };
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserDTO>> getUsers() {
        List<UserDTO> dtos = userService.getAllUsers().stream()
                .map(userWebMapper::toDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @Override
    public ResponseEntity<UserDTO> getUserById(UUID userId) {
        return userService.getUserById(userId)
                .map(userWebMapper::toDTO)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
