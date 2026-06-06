package com.goattuna.api.models.mappers;

import com.goattuna.api.models.dto.InvoiceDTO;
import com.goattuna.api.models.dto.InvoiceDetailDTO;
import com.goattuna.api.models.entities.Invoice;
import com.goattuna.api.models.entities.InvoiceDetail;

import java.util.List;
import java.util.stream.Collectors;

public class InvoiceMapper {
    public static InvoiceDTO toDTO(Invoice invoice) {
        if (invoice == null) return null;
        
        List<InvoiceDetailDTO> detailDTOs = null;
        if (invoice.getInvoiceDetails() != null) {
            detailDTOs = invoice.getInvoiceDetails().stream().map(InvoiceMapper::toDetailDTO).collect(Collectors.toList());
        }

        return InvoiceDTO.builder()
                .id(invoice.getId())
                .contractId(invoice.getContract().getId())
                .roomId(invoice.getContract().getRoom().getId())
                .roomNumber(invoice.getContract().getRoom().getRoomNumber())
                .tenantId(invoice.getContract().getTenant().getId())
                .tenantName(invoice.getContract().getTenant().getFullName())
                .invoiceDate(invoice.getInvoiceDate())
                .totalAmount(invoice.getTotalAmount())
                .status(invoice.getStatus())
                .paymentMethod(invoice.getPaymentMethod())
                .paymentDate(invoice.getPaymentDate())
                .invoiceDetails(detailDTOs)
                .build();
    }

    public static InvoiceDetailDTO toDetailDTO(InvoiceDetail detail) {
        if (detail == null) return null;
        
        return InvoiceDetailDTO.builder()
                .id(detail.getId())
                .serviceId(detail.getService() != null ? detail.getService().getId() : null)
                .serviceName(detail.getService() != null ? detail.getService().getName() : "Tiền phòng")
                .unit(detail.getService() != null ? detail.getService().getUnit() : "Tháng")
                .unitPrice(detail.getService() != null ? detail.getService().getUnitPrice() : detail.getTotalPrice())
                .oldIndicator(detail.getOldIndicator())
                .newIndicator(detail.getNewIndicator())
                .quantity(detail.getQuantity())
                .totalPrice(detail.getTotalPrice())
                .build();
    }
}
