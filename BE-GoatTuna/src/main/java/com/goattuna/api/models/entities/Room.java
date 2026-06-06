package com.goattuna.api.models.entities;

import jakarta.persistence.*;
import lombok.*;
import com.goattuna.api.common.base.BaseEntity;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.math.BigDecimal;

@Entity(name = "rooms")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@SQLDelete(sql = "UPDATE rooms SET status = 'DELETED' WHERE id=?")
@SQLRestriction("status <> 'DELETED'")
public class Room extends BaseEntity {

    @Column(name = "room_number", nullable = false, unique = true, columnDefinition = "VARCHAR(20)")
    private String roomNumber;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal price;

    @Column(precision = 5, scale = 2)
    private BigDecimal area;

    @Column(columnDefinition = "VARCHAR(20) DEFAULT 'AVAILABLE'")
    private String status;

    @Column(columnDefinition = "TEXT")
    private String description;
}
