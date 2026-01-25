package de.hawhamburg.tim.comasys.infrastructure.security;

import de.hawhamburg.tim.comasys.application.domain.model.User;
import de.hawhamburg.tim.comasys.application.port.out.UserPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.context.annotation.Primary;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collection;

@Service
@Primary
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserPersistencePort userPersistencePort;
    private final InMemoryUserDetailsManager inMemoryUserDetailsManager;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // First, try to load from database
        var dbUser = userPersistencePort.loadUserByUsername(username);
        if (dbUser.isPresent()) {
            User user = dbUser.get();
            return createUserDetails(user);
        }

        // Fallback to in-memory users (for admin, speaker, attendee)
        try {
            return inMemoryUserDetailsManager.loadUserByUsername(username);
        } catch (UsernameNotFoundException e) {
            throw new UsernameNotFoundException("User not found: " + username);
        }
    }

    private UserDetails createUserDetails(User user) {
        Collection<GrantedAuthority> authorities = new ArrayList<>();
        
        // Convert UserRole to Spring Security role
        String role = switch (user.getRole()) {
            case ADMIN_ORGANIZER -> "ROLE_ADMIN";
            case SPEAKER -> "ROLE_SPEAKER";
            case ATTENDEE -> "ROLE_ATTENDEE";
            case STAFF -> "ROLE_ATTENDEE"; // Fallback
        };
        
        authorities.add(new SimpleGrantedAuthority(role));

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword()) // Already encoded with BCrypt
                .authorities(authorities)
                .build();
    }
}
