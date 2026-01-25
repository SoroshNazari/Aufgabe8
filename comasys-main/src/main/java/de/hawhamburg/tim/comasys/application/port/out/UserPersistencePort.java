package de.hawhamburg.tim.comasys.application.port.out;

import de.hawhamburg.tim.comasys.application.domain.model.User;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserPersistencePort {
    User save(User user);
    
    Optional<User> loadUser(UUID id);
    
    Optional<User> loadUserByUsername(String username);
    
    List<User> loadAllUsers();
    
    boolean existsByUsername(String username);
    
    boolean existsByEmail(String email);
}
