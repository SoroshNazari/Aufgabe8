package de.hawhamburg.tim.comasys.adapter.in.web.auth;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthUserDTO {
    private String username;
    private List<String> roles;
}
