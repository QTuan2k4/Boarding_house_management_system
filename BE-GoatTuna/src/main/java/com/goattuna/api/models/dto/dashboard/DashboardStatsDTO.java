package com.goattuna.api.models.dto.dashboard;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private BigDecimal monthlyRevenue;
    private BigDecimal revenueGrowth;
    private int totalRooms;
    private int occupiedRooms;
    private double occupancyRate;
    private int activeTenants;
    private int unpaidInvoices;
}
