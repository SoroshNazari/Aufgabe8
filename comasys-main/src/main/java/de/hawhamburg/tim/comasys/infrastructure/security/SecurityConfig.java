package de.hawhamburg.tim.comasys.infrastructure.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

import static org.springframework.security.config.Customizer.withDefaults;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity // Erlaubt @PreAuthorize
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // Für API deaktivieren
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/v1/conferences/**").permitAll() // Konferenzen sind öffentlich
                        .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                        .anyRequest().authenticated())
                .httpBasic(withDefaults()); // Simple Basic Auth für Demo/MVP

        return http.build();
    }

    @Bean
    public org.springframework.security.core.userdetails.UserDetailsService userDetailsService() {
        org.springframework.security.core.userdetails.UserDetails admin = org.springframework.security.core.userdetails.User
                .withDefaultPasswordEncoder()
                .username("admin")
                .password("admin")
                .roles("ADMIN")
                .build();

        org.springframework.security.core.userdetails.UserDetails speaker = org.springframework.security.core.userdetails.User
                .withDefaultPasswordEncoder()
                .username("speaker")
                .password("password")
                .roles("SPEAKER")
                .build();

        org.springframework.security.core.userdetails.UserDetails attendee = org.springframework.security.core.userdetails.User
                .withDefaultPasswordEncoder()
                .username("attendee")
                .password("password")
                .roles("ATTENDEE")
                .build();

        return new org.springframework.security.provisioning.InMemoryUserDetailsManager(admin, speaker, attendee);
    }
}
