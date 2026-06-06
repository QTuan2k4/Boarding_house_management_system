package com.goattuna.api.models.entities;

import jakarta.persistence.*;
import lombok.*;
import com.goattuna.api.common.base.BaseEntity;

import java.math.BigDecimal;

@Entity(name = "services")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Service {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, columnDefinition = "VARCHAR(100)")
    private String name;

    @Column(name = "unit_price", nullable = false, precision = 12, scale = 2)
    private BigDecimal unitPrice;

    @Column(nullable = false, columnDefinition = "VARCHAR(20)")
    private String unit;

    @Column(columnDefinition = "VARCHAR(255)")
    private String description;
}
