package de.hawhamburg.tim.comasys.application.domain.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.UUID;

@Getter
@RequiredArgsConstructor
public class Room {
    private final UUID id;
    private final String name;
    private final int capacity;

    public static Room create(String name, int capacity) {
        return new Room(UUID.randomUUID(), name, capacity);
    }
}
