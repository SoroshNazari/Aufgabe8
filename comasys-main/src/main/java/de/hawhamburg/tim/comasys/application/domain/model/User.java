package de.hawhamburg.tim.comasys.application.domain.model;

import java.util.UUID;

public class User {
    private UUID id;
    private String username;
    private String password;
    private String email;
    private UserRole role;
    private String firstName;
    private String lastName;
    private String bio;
    private String organization;

    private User(UUID id, String username, String password, String email, UserRole role, 
                String firstName, String lastName, String bio, String organization) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.email = email;
        this.role = role;
        this.firstName = firstName;
        this.lastName = lastName;
        this.bio = bio;
        this.organization = organization;
    }

    public static User create(String username, String password, String email, UserRole role,
                              String firstName, String lastName, String bio, String organization) {
        return new User(UUID.randomUUID(), username, password, email, role, firstName, lastName, bio, organization);
    }

    public static User of(UUID id, String username, String password, String email, UserRole role,
                          String firstName, String lastName, String bio, String organization) {
        return new User(id, username, password, email, role, firstName, lastName, bio, organization);
    }

    // Getters
    public UUID getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getPassword() {
        return password;
    }

    public String getEmail() {
        return email;
    }

    public UserRole getRole() {
        return role;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getBio() {
        return bio;
    }

    public String getOrganization() {
        return organization;
    }
}
