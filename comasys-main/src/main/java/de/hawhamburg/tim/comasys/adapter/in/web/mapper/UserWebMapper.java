package de.hawhamburg.tim.comasys.adapter.in.web.mapper;

import de.hawhamburg.tim.comasys.adapter.in.web.model.UserDTO;
import de.hawhamburg.tim.comasys.application.domain.model.User;
import de.hawhamburg.tim.comasys.application.domain.model.UserRole;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface UserWebMapper {
    default UserDTO toDTO(User user) {
        if (user == null) {
            return null;
        }
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setRole(convertUserRoleToRoleEnum(user.getRole()));
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setBio(user.getBio());
        dto.setOrganization(user.getOrganization());
        return dto;
    }

    default UserDTO.RoleEnum convertUserRoleToRoleEnum(UserRole role) {
        return switch (role) {
            case ADMIN_ORGANIZER -> UserDTO.RoleEnum.ADMIN;
            case SPEAKER -> UserDTO.RoleEnum.SPEAKER;
            case ATTENDEE -> UserDTO.RoleEnum.ATTENDEE;
            case STAFF -> UserDTO.RoleEnum.ATTENDEE; // Fallback
        };
    }
}
