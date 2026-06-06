package com.goattuna.api.models.dto.dashboard;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExpiringContractDTO {
    private Long contractId;
    private String tenantName;
    private String roomNumber;
    private LocalDate endDate;
    private long daysRemaining;
}
