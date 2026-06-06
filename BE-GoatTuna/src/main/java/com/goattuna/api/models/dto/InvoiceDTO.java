package com.goattuna.api.models.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InvoiceDTO {
    private Long id;
    private Long contractId;
    private Long roomId;
    private String roomNumber;
    private Long tenantId;
    private String tenantName;
    private LocalDate invoiceDate;
    private BigDecimal totalAmount;
    private String status;
    private String paymentMethod;
    private LocalDateTime paymentDate;
    private List<InvoiceDetailDTO> invoiceDetails;
}
