package com.goattuna.api.controllers;

import com.goattuna.api.models.dto.InvoiceCreateDTO;
import com.goattuna.api.models.dto.InvoiceDTO;
import com.goattuna.api.services.IInvoiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/invoices")
@RequiredArgsConstructor
public class InvoiceController {

    private final IInvoiceService invoiceService;

    @GetMapping
    public Page<InvoiceDTO> getInvoices(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {
        
        Sort sort = direction.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return invoiceService.getInvoices(keyword, pageable);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InvoiceDTO> getInvoiceById(@PathVariable Long id) {
        return ResponseEntity.ok(invoiceService.getInvoiceById(id));
    }

    @PostMapping
    public ResponseEntity<InvoiceDTO> createInvoice(@RequestBody InvoiceCreateDTO createDTO) {
        return ResponseEntity.ok(invoiceService.createInvoice(createDTO));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InvoiceDTO> updateInvoice(@PathVariable Long id, @RequestBody InvoiceCreateDTO updateDTO) {
        return ResponseEntity.ok(invoiceService.updateInvoice(id, updateDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInvoice(@PathVariable Long id) {
        invoiceService.deleteInvoice(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<Void> payInvoice(
            @PathVariable Long id,
            @RequestParam(defaultValue = "CASH") String paymentMethod) {
        invoiceService.updatePaymentStatus(id, "PAID", paymentMethod);
        return ResponseEntity.ok().build();
    }

    @PostMapping(value = "/import", consumes = org.springframework.http.MediaType.MULTIPART_FORM_DATA_VALUE)
    public void importInvoices(@RequestParam("file") org.springframework.web.multipart.MultipartFile file) {
        invoiceService.importInvoicesFromExcel(file);
    }
}
