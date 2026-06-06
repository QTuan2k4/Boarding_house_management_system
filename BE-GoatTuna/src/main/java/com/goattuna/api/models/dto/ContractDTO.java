package com.goattuna.api.models.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContractDTO {
    private Long id;
    private Long tenantId;
    private String tenantName;
    private Long roomId;
    private String roomNumber;
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal deposit;
    private String status;
    private List<Long> serviceIds; // Dịch vụ đi kèm
    private List<MeterReadingDTO> meterReadings; // Chỉ số ban đầu

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MeterReadingDTO {
        private Long serviceId;
        private Integer indicator;
    }
}
