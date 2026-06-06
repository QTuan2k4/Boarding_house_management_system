package com.goattuna.api.models.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class InvoiceCreateDTO {
    @NotNull(message = "Hợp đồng không được để trống")
    private Long contractId;

    @NotNull(message = "Tháng/năm thu tiền không được để trống")
    private LocalDate invoiceDate;

    private List<ServiceReadingDTO> serviceReadings;
    
    private List<Long> excludedServiceIds;

    @Data
    public static class ServiceReadingDTO {
        private Long serviceId;
        private Integer newIndicator;
    }
}
