package de.hawhamburg.tim.comasys.application.service;

import de.hawhamburg.tim.comasys.application.domain.model.User;
import de.hawhamburg.tim.comasys.application.domain.model.UserRole;
import de.hawhamburg.tim.comasys.application.port.out.UserPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserPersistencePort userPersistencePort;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public User createUser(String username, String password, String email, UserRole role,
                          String firstName, String lastName, String bio, String organization) {
        // Check if username already exists
        if (userPersistencePort.existsByUsername(username)) {
            throw new IllegalArgumentException("Username already exists: " + username);
        }

        // Check if email already exists
        if (userPersistencePort.existsByEmail(email)) {
            throw new IllegalArgumentException("Email already exists: " + email);
        }

        // Encode password
        String encodedPassword = passwordEncoder.encode(password);

        // Create user
        User user = User.create(username, encodedPassword, email, role, firstName, lastName, bio, organization);
        return userPersistencePort.save(user);
    }

    public Optional<User> getUserById(UUID id) {
        return userPersistencePort.loadUser(id);
    }

    public Optional<User> getUserByUsername(String username) {
        return userPersistencePort.loadUserByUsername(username);
    }

    public List<User> getAllUsers() {
        return userPersistencePort.loadAllUsers();
    }
}
