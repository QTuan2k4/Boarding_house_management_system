package com.goattuna.api.services.implement;

import com.goattuna.api.models.dto.dashboard.DashboardResponseDTO;
import com.goattuna.api.models.dto.dashboard.DashboardStatsDTO;
import com.goattuna.api.models.dto.dashboard.ExpiringContractDTO;
import com.goattuna.api.models.dto.dashboard.RevenueTrendDTO;
import com.goattuna.api.models.entities.Contract;
import com.goattuna.api.repositories.ContractRepository;
import com.goattuna.api.repositories.InvoiceRepository;
import com.goattuna.api.repositories.RoomRepository;
import com.goattuna.api.services.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final InvoiceRepository invoiceRepository;
    private final RoomRepository roomRepository;
    private final ContractRepository contractRepository;

    @Override
    public DashboardResponseDTO getDashboardData() {
        LocalDate today = LocalDate.now();

        // 1. Calculate Stats
        DashboardStatsDTO stats = calculateStats(today);

        // 2. Calculate Revenue Trend (Last 6 months)
        List<RevenueTrendDTO> revenueTrend = calculateRevenueTrend(today);

        // 3. Get Expiring Contracts (Next 30 days)
        List<ExpiringContractDTO> expiringContracts = getExpiringContracts(today);

        return DashboardResponseDTO.builder()
                .stats(stats)
                .revenueTrend(revenueTrend)
                .expiringContracts(expiringContracts)
                .build();
    }

    private DashboardStatsDTO calculateStats(LocalDate today) {
        // Monthly Revenue (Current Month)
        LocalDate startOfMonth = today.withDayOfMonth(1);
        LocalDate endOfMonth = today.withDayOfMonth(today.lengthOfMonth());
        BigDecimal currentMonthRevenue = invoiceRepository.sumTotalAmountByStatusAndInvoiceDateBetween("PAID", startOfMonth, endOfMonth)
                .orElse(BigDecimal.ZERO);

        // Revenue Growth
        LocalDate startOfLastMonth = startOfMonth.minusMonths(1);
        LocalDate endOfLastMonth = startOfLastMonth.withDayOfMonth(startOfLastMonth.lengthOfMonth());
        BigDecimal lastMonthRevenue = invoiceRepository.sumTotalAmountByStatusAndInvoiceDateBetween("PAID", startOfLastMonth, endOfLastMonth)
                .orElse(BigDecimal.ZERO);

        BigDecimal revenueGrowth = BigDecimal.ZERO;
        if (lastMonthRevenue.compareTo(BigDecimal.ZERO) > 0) {
            revenueGrowth = currentMonthRevenue.subtract(lastMonthRevenue)
                    .divide(lastMonthRevenue, 4, RoundingMode.HALF_UP)
                    .multiply(new BigDecimal("100"));
        } else if (currentMonthRevenue.compareTo(BigDecimal.ZERO) > 0) {
            revenueGrowth = new BigDecimal("100"); // 100% growth if last month was 0 and this month > 0
        }

        // Rooms and Occupancy
        int totalRooms = (int) roomRepository.count();
        int occupiedRooms = (int) roomRepository.countByStatus("OCCUPIED");
        double occupancyRate = totalRooms > 0 ? (double) occupiedRooms / totalRooms * 100 : 0;

        // Active Tenants
        int activeTenants = (int) contractRepository.countByStatus("ACTIVE");

        // Unpaid Invoices
        int unpaidInvoices = (int) invoiceRepository.countByStatus("UNPAID");

        return DashboardStatsDTO.builder()
                .monthlyRevenue(currentMonthRevenue)
                .revenueGrowth(revenueGrowth)
                .totalRooms(totalRooms)
                .occupiedRooms(occupiedRooms)
                .occupancyRate(occupancyRate)
                .activeTenants(activeTenants)
                .unpaidInvoices(unpaidInvoices)
                .build();
    }

    private List<RevenueTrendDTO> calculateRevenueTrend(LocalDate today) {
        List<RevenueTrendDTO> trend = new ArrayList<>();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("M/yyyy");

        // Last 6 months including current
        for (int i = 5; i >= 0; i--) {
            LocalDate monthDate = today.minusMonths(i);
            LocalDate start = monthDate.withDayOfMonth(1);
            LocalDate end = monthDate.withDayOfMonth(monthDate.lengthOfMonth());

            BigDecimal revenue = invoiceRepository.sumTotalAmountByStatusAndInvoiceDateBetween("PAID", start, end)
                    .orElse(BigDecimal.ZERO);

            trend.add(RevenueTrendDTO.builder()
                    .month(monthDate.format(formatter))
                    .revenue(revenue)
                    .build());
        }

        return trend;
    }

    private List<ExpiringContractDTO> getExpiringContracts(LocalDate today) {
        LocalDate limitDate = today.plusDays(30);
        List<Contract> contracts = contractRepository.findByStatusAndEndDateBetweenOrderByEndDateAsc("ACTIVE", today, limitDate);

        return contracts.stream().map(contract -> {
            long daysRemaining = ChronoUnit.DAYS.between(today, contract.getEndDate());
            return ExpiringContractDTO.builder()
                    .contractId(contract.getId())
                    .tenantName(contract.getTenant().getFullName())
                    .roomNumber(contract.getRoom().getRoomNumber())
                    .endDate(contract.getEndDate())
                    .daysRemaining(daysRemaining)
                    .build();
        }).collect(Collectors.toList());
    }
}
