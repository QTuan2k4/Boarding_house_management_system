package com.goattuna.api.services;

import com.goattuna.api.models.dto.InvoiceCreateDTO;
import com.goattuna.api.models.dto.InvoiceDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

public interface IInvoiceService {
    Page<InvoiceDTO> getInvoices(String keyword, Pageable pageable);
    InvoiceDTO getInvoiceById(Long id);
    InvoiceDTO createInvoice(InvoiceCreateDTO createDTO);
    void updatePaymentStatus(Long id, String status, String paymentMethod);
    InvoiceDTO updateInvoice(Long id, InvoiceCreateDTO updateDTO);
    void deleteInvoice(Long id);
    void importInvoicesFromExcel(MultipartFile file);
    List<InvoiceDTO> getMyInvoices();
}
