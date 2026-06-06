package com.goattuna.api.models.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InvoiceDetailDTO {
    private Long id;
    private Long serviceId;
    private String serviceName;
    private String unit;
    private BigDecimal unitPrice;
    private Integer oldIndicator;
    private Integer newIndicator;
    private BigDecimal quantity;
    private BigDecimal totalPrice;
}
