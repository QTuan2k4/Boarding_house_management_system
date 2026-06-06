package com.goattuna.api.models.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UtilityServiceDTO {
    private Long id;
    private String name;
    private BigDecimal unitPrice;
    private String unit;
    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
