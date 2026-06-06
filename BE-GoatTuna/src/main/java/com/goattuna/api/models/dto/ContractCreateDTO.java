package com.goattuna.api.models.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContractCreateDTO {
    @NotNull(message = "Tenant ID is required")
    private Long tenantId;

    @NotNull(message = "Room ID is required")
    private Long roomId;

    @NotNull(message = "Start date is required")
    private LocalDate startDate;

    @NotNull(message = "End date is required")
    private LocalDate endDate;

    @NotNull(message = "Deposit is required")
    private BigDecimal deposit;
    
    private List<Long> serviceIds; // Danh sách ID các dịch vụ đi kèm
    
    private List<ContractDTO.MeterReadingDTO> meterReadings; // Chỉ số đầu kỳ
}
