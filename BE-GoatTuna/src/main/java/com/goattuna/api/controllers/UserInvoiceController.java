package com.goattuna.api.controllers;

import com.goattuna.api.models.dto.InvoiceDTO;
import com.goattuna.api.services.IInvoiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/user/invoices")
@RequiredArgsConstructor
public class UserInvoiceController {

    private final IInvoiceService invoiceService;

    @GetMapping
    public ResponseEntity<List<InvoiceDTO>> getMyInvoices() {
        return ResponseEntity.ok(invoiceService.getMyInvoices());
    }
}
