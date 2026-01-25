package de.hawhamburg.tim.comasys.adapter.out.persistence.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "conference")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ConferenceJpaEntity {

    @Id
    private UUID id;
    private String name;
    private LocalDate startDate;
    private LocalDate endDate;
    private String logoUrl;
    private String primaryColor;
}