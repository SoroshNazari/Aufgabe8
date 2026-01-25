package de.hawhamburg.tim.comasys.config;

import de.hawhamburg.tim.comasys.application.domain.model.Conference;
import de.hawhamburg.tim.comasys.application.domain.model.Room;
import de.hawhamburg.tim.comasys.application.domain.model.Talk;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceCommand;
import de.hawhamburg.tim.comasys.application.port.in.CreateConferenceUseCase;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkCommand;
import de.hawhamburg.tim.comasys.application.port.in.CreateTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.in.ManageRoomUseCase;
import de.hawhamburg.tim.comasys.application.port.in.ScheduleTalkUseCase;
import de.hawhamburg.tim.comasys.application.port.out.RoomPersistencePort;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.UUID;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(
            ManageRoomUseCase manageRoomUseCase,
            CreateConferenceUseCase createConferenceUseCase,
            CreateTalkUseCase createTalkUseCase,
            ScheduleTalkUseCase scheduleTalkUseCase,
            RoomPersistencePort roomPersistencePort) {
        return args -> {
            // Step 1: Create rooms first
            createRoom(manageRoomUseCase, "Main Hall", 500);
            createRoom(manageRoomUseCase, "Conference Room A", 150);
            createRoom(manageRoomUseCase, "Conference Room B", 150);
            createRoom(manageRoomUseCase, "Workshop Room 1", 50);
            createRoom(manageRoomUseCase, "Workshop Room 2", 50);
            createRoom(manageRoomUseCase, "Seminar Room Alpha", 80);
            createRoom(manageRoomUseCase, "Seminar Room Beta", 80);
            createRoom(manageRoomUseCase, "Meeting Room 101", 30);
            createRoom(manageRoomUseCase, "Meeting Room 102", 30);
            createRoom(manageRoomUseCase, "Auditorium", 300);

            // Step 2: Get a room for scheduling (use Main Hall)
            List<Room> rooms = roomPersistencePort.loadAllRooms();
            Room mainHall = rooms.stream()
                    .filter(r -> r.getName().equals("Main Hall"))
                    .findFirst()
                    .orElse(rooms.isEmpty() ? null : rooms.get(0));

            if (mainHall == null) {
                System.out.println("No rooms available, skipping conference/talk initialization");
                return;
            }

            // Create 3 conferences, each for 1 day
            LocalDate today = LocalDate.now();
            String[] conferenceNames = {"Java Conference 2026", "Spring Boot Summit", "Microservices Workshop"};
            String[] colors = {"#3f51b5", "#e91e63", "#4caf50"};

            for (int i = 0; i < 3; i++) {
                LocalDate conferenceDate = today.plusDays(i);
                
                // Create conference
                CreateConferenceCommand confCommand = new CreateConferenceCommand(
                        conferenceNames[i],
                        conferenceDate,
                        conferenceDate, // Same day (1 day conference)
                        "",
                        colors[i]
                );

                Conference conference = createConferenceUseCase.createConference(confCommand);
                System.out.println("Created conference: " + conference.getName() + " (ID: " + conference.getId() + ")");

                // Create 5 talks for this conference
                String[] talkTitles = {
                    "Introduction to Modern Java",
                    "Spring Boot Best Practices",
                    "RESTful API Design",
                    "Database Optimization",
                    "Testing Strategies"
                };
                String[] descriptions = {
                    "Learn the latest features in Java and how to use them effectively.",
                    "Discover best practices for building Spring Boot applications.",
                    "Design clean and maintainable REST APIs.",
                    "Optimize your database queries for better performance.",
                    "Implement comprehensive testing strategies for your applications."
                };
                String[] speakerNames = {
                    "Dr. Sarah Johnson",
                    "Prof. Michael Chen",
                    "Emma Williams",
                    "David Martinez",
                    "Lisa Anderson"
                };

                // Schedule talks: 09:00, 10:00, 11:00, 12:00, 13:00 (45 min each, 15 min break)
                for (int j = 0; j < 5; j++) {
                    int startHour = 9 + j; // 9, 10, 11, 12, 13
                    OffsetDateTime startTime = OffsetDateTime.of(
                            conferenceDate.getYear(),
                            conferenceDate.getMonthValue(),
                            conferenceDate.getDayOfMonth(),
                            startHour,
                            0,
                            0,
                            0,
                            ZoneOffset.ofHours(1) // UTC+1
                    );

                    // Create talk
                    CreateTalkCommand talkCommand = new CreateTalkCommand(
                            conference.getId(),
                            talkTitles[j],
                            descriptions[j],
                            UUID.randomUUID(), // Placeholder speaker ID
                            speakerNames[j],
                            45
                    );

                    Talk talk = createTalkUseCase.createTalk(talkCommand);
                    System.out.println("  Created talk: " + talk.getTitle() + " (ID: " + talk.getId() + ")");

                    // Schedule the talk
                    ScheduleTalkUseCase.ScheduleTalkCommand scheduleCommand = ScheduleTalkUseCase.ScheduleTalkCommand.builder()
                            .roomId(mainHall.getId())
                            .startTime(startTime)
                            .build();

                    scheduleTalkUseCase.scheduleTalk(talk.getId(), scheduleCommand);
                    System.out.println("  Scheduled talk at: " + startTime);
                }
            }

            System.out.println("Successfully initialized 3 conferences with 5 talks each!");
        };
    }

    private void createRoom(ManageRoomUseCase useCase, String name, int capacity) {
        try {
            useCase.createRoom(name, capacity);
        } catch (Exception e) {
            // Room might already exist, ignore
        }
    }
}
