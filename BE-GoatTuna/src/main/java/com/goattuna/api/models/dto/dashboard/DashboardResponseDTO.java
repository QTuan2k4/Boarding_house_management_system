package com.goattuna.api.models.dto.dashboard;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponseDTO {
    private DashboardStatsDTO stats;
    private List<RevenueTrendDTO> revenueTrend;
    private List<ExpiringContractDTO> expiringContracts;
}
