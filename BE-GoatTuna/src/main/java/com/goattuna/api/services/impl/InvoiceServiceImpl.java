package com.goattuna.api.services.impl;

import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.models.dto.InvoiceCreateDTO;
import com.goattuna.api.models.dto.InvoiceDTO;
import com.goattuna.api.models.entities.*;
import com.goattuna.api.models.mappers.InvoiceMapper;
import com.goattuna.api.repositories.*;
import com.goattuna.api.services.IInvoiceService;
import com.goattuna.api.services.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InvoiceServiceImpl implements IInvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final ContractRepository contractRepository;
    private final UtilityServiceRepository utilityServiceRepository;
    private final ContractMeterReadingRepository meterReadingRepository;
    private final InvoiceDetailRepository invoiceDetailRepository;
    private final ContractServiceRepository contractServiceRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Override
    public Page<InvoiceDTO> getInvoices(String keyword, Pageable pageable) {
        return invoiceRepository.findByKeyword(keyword, pageable).map(InvoiceMapper::toDTO);
    }

    @Override
    public InvoiceDTO getInvoiceById(Long id) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Invoice"));
        return InvoiceMapper.toDTO(invoice);
    }

    @Override
    @Transactional
    public InvoiceDTO createInvoice(InvoiceCreateDTO createDTO) {
        Contract contract = contractRepository.findById(createDTO.getContractId())
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Contract"));

        Invoice invoice = Invoice.builder()
                .contract(contract)
                .invoiceDate(createDTO.getInvoiceDate())
                .status("UNPAID")
                .totalAmount(BigDecimal.ZERO)
                .build();
        
        invoice = invoiceRepository.save(invoice);
        List<InvoiceDetail> details = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        // 1. Add Room Price
        InvoiceDetail roomDetail = InvoiceDetail.builder()
                .invoice(invoice)
                .service(null)
                .quantity(BigDecimal.ONE)
                .totalPrice(contract.getRoom().getPrice())
                .build();
        details.add(invoiceDetailRepository.save(roomDetail));
        totalAmount = totalAmount.add(contract.getRoom().getPrice());

        // 2. Add Services (Water, Electricity, etc.)
        List<ContractService> activeServices = contractServiceRepository.findByContractId(contract.getId());
        
        for (ContractService cs : activeServices) {
            UtilityService utilityService = cs.getUtilityService();
            
            if (createDTO.getExcludedServiceIds() != null && createDTO.getExcludedServiceIds().contains(utilityService.getId())) {
                continue;
            }
            
            BigDecimal serviceTotalPrice = BigDecimal.ZERO;
            BigDecimal quantity = BigDecimal.ONE; // default quantity
            Integer oldInd = null;
            Integer newInd = null;

            if ("Điện".equalsIgnoreCase(utilityService.getName()) || 
                "Nước".equalsIgnoreCase(utilityService.getName())) {
                
                // Get old indicator from ContractMeterReading
                ContractMeterReading oldReading = meterReadingRepository.findByContractIdAndUtilityServiceId(contract.getId(), utilityService.getId());
                oldInd = oldReading != null ? oldReading.getIndicator() : 0;
                
                // Find new indicator from input DTO
                newInd = oldInd;
                if (createDTO.getServiceReadings() != null) {
                    for (InvoiceCreateDTO.ServiceReadingDTO reading : createDTO.getServiceReadings()) {
                        if (reading.getServiceId().equals(utilityService.getId())) {
                            newInd = reading.getNewIndicator();
                            break;
                        }
                    }
                }

                if (newInd < oldInd) {
                    throw new AppException(ErrorCode.VALIDATION_ERROR, "Chỉ số mới không thể nhỏ hơn chỉ số cũ cho dịch vụ: " + utilityService.getName());
                }

                quantity = new BigDecimal(newInd - oldInd);
                serviceTotalPrice = quantity.multiply(utilityService.getUnitPrice());

                // Cập nhật lại chỉ số cũ cho tháng sau
                if (oldReading != null) {
                    oldReading.setIndicator(newInd);
                    meterReadingRepository.save(oldReading);
                } else {
                    ContractMeterReading newReading = ContractMeterReading.builder()
                            .contract(contract)
                            .utilityService(utilityService)
                            .indicator(newInd)
                            .build();
                    meterReadingRepository.save(newReading);
                }

            } else {
                // Các dịch vụ cố định (Wifi, rác...)
                serviceTotalPrice = utilityService.getUnitPrice();
            }

            InvoiceDetail serviceDetail = InvoiceDetail.builder()
                    .invoice(invoice)
                    .service(utilityService)
                    .oldIndicator(oldInd)
                    .newIndicator(newInd)
                    .quantity(quantity)
                    .totalPrice(serviceTotalPrice)
                    .build();
            details.add(invoiceDetailRepository.save(serviceDetail));
            totalAmount = totalAmount.add(serviceTotalPrice);
        }

        invoice.setInvoiceDetails(details);
        invoice.setTotalAmount(totalAmount);
        invoice = invoiceRepository.save(invoice);

        // Gửi thông báo có hóa đơn mới
        String monthStr = createDTO.getInvoiceDate().getMonthValue() + "/" + createDTO.getInvoiceDate().getYear();
        notificationService.sendSystemNotification(
                contract.getTenant().getId(),
                "Hóa đơn mới tháng " + monthStr,
                "Hóa đơn tháng " + monthStr + " của phòng " + contract.getRoom().getRoomNumber() + " đã được tạo với tổng tiền: " + totalAmount.longValue() + " ₫. Vui lòng thanh toán đúng hạn.",
                "BILLING"
        );

        return InvoiceMapper.toDTO(invoice);
    }

    @Override
    @Transactional
    public void updatePaymentStatus(Long id, String status, String paymentMethod) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Invoice"));
        invoice.setStatus(status);
        if ("PAID".equals(status)) {
            invoice.setPaymentMethod(paymentMethod);
            invoice.setPaymentDate(LocalDateTime.now());
            
            // Gửi thông báo thanh toán thành công
            String monthStr = invoice.getInvoiceDate().getMonthValue() + "/" + invoice.getInvoiceDate().getYear();
            notificationService.sendSystemNotification(
                    invoice.getContract().getTenant().getId(),
                    "Thanh toán thành công",
                    "Hóa đơn tháng " + monthStr + " của phòng " + invoice.getContract().getRoom().getRoomNumber() + " đã được thanh toán thành công (" + paymentMethod + ").",
                    "BILLING"
            );
        }
        invoiceRepository.save(invoice);
    }

    @Override
    @Transactional
    public void deleteInvoice(Long id) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Invoice"));

        if ("PAID".equals(invoice.getStatus())) {
            throw new AppException(ErrorCode.VALIDATION_ERROR, "Không thể xóa hóa đơn đã thanh toán");
        }

        // Revert contract meter readings
        for (InvoiceDetail detail : invoice.getInvoiceDetails()) {
            if (detail.getService() != null && detail.getOldIndicator() != null) {
                ContractMeterReading reading = meterReadingRepository
                        .findByContractIdAndUtilityServiceId(invoice.getContract().getId(), detail.getService().getId());
                if (reading != null) {
                    reading.setIndicator(detail.getOldIndicator());
                    meterReadingRepository.save(reading);
                }
            }
        }

        invoiceRepository.delete(invoice);
    }

    @Override
    @Transactional
    public InvoiceDTO updateInvoice(Long id, InvoiceCreateDTO updateDTO) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Invoice"));

        if ("PAID".equals(invoice.getStatus())) {
            throw new AppException(ErrorCode.VALIDATION_ERROR, "Không thể sửa hóa đơn đã thanh toán");
        }

        // Revert contract meter readings back to old indicators to recalculate properly
        for (InvoiceDetail detail : invoice.getInvoiceDetails()) {
            if (detail.getService() != null && detail.getOldIndicator() != null) {
                ContractMeterReading reading = meterReadingRepository
                        .findByContractIdAndUtilityServiceId(invoice.getContract().getId(), detail.getService().getId());
                if (reading != null) {
                    reading.setIndicator(detail.getOldIndicator());
                    meterReadingRepository.save(reading);
                }
            }
        }

        // Delete old details (handled by orphanRemoval when cleared)
        invoice.getInvoiceDetails().clear();

        // Update basic info
        invoice.setInvoiceDate(updateDTO.getInvoiceDate());
        
        List<InvoiceDetail> details = invoice.getInvoiceDetails();
        BigDecimal totalAmount = BigDecimal.ZERO;
        Contract contract = invoice.getContract();

        // 1. Add Room Price
        InvoiceDetail roomDetail = InvoiceDetail.builder()
                .invoice(invoice)
                .service(null)
                .quantity(BigDecimal.ONE)
                .totalPrice(contract.getRoom().getPrice())
                .build();
        details.add(invoiceDetailRepository.save(roomDetail));
        totalAmount = totalAmount.add(contract.getRoom().getPrice());

        // 2. Add Services (Water, Electricity, etc.)
        List<ContractService> activeServices = contractServiceRepository.findByContractId(contract.getId());
        
        for (ContractService cs : activeServices) {
            UtilityService utilityService = cs.getUtilityService();
            
            if (updateDTO.getExcludedServiceIds() != null && updateDTO.getExcludedServiceIds().contains(utilityService.getId())) {
                continue;
            }
            
            BigDecimal serviceTotalPrice = BigDecimal.ZERO;
            BigDecimal quantity = BigDecimal.ONE; // default quantity
            Integer oldInd = null;
            Integer newInd = null;

            if ("Điện".equalsIgnoreCase(utilityService.getName()) || 
                "Nước".equalsIgnoreCase(utilityService.getName())) {
                
                // Get old indicator from ContractMeterReading (now reverted to original state)
                ContractMeterReading oldReading = meterReadingRepository.findByContractIdAndUtilityServiceId(contract.getId(), utilityService.getId());
                oldInd = oldReading != null ? oldReading.getIndicator() : 0;
                
                // Find new indicator from input DTO
                newInd = oldInd;
                if (updateDTO.getServiceReadings() != null) {
                    for (InvoiceCreateDTO.ServiceReadingDTO reading : updateDTO.getServiceReadings()) {
                        if (reading.getServiceId().equals(utilityService.getId())) {
                            newInd = reading.getNewIndicator();
                            break;
                        }
                    }
                }

                if (newInd < oldInd) {
                    throw new AppException(ErrorCode.VALIDATION_ERROR, "Chỉ số mới không thể nhỏ hơn chỉ số cũ cho dịch vụ: " + utilityService.getName());
                }

                quantity = new BigDecimal(newInd - oldInd);
                serviceTotalPrice = quantity.multiply(utilityService.getUnitPrice());

                // Update new indicator for next month
                if (oldReading != null) {
                    oldReading.setIndicator(newInd);
                    meterReadingRepository.save(oldReading);
                } else {
                    ContractMeterReading newReading = ContractMeterReading.builder()
                            .contract(contract)
                            .utilityService(utilityService)
                            .indicator(newInd)
                            .build();
                    meterReadingRepository.save(newReading);
                }

            } else {
                // Fixed services (Wifi, garbage...)
                serviceTotalPrice = utilityService.getUnitPrice();
            }

            InvoiceDetail serviceDetail = InvoiceDetail.builder()
                    .invoice(invoice)
                    .service(utilityService)
                    .oldIndicator(oldInd)
                    .newIndicator(newInd)
                    .quantity(quantity)
                    .totalPrice(serviceTotalPrice)
                    .build();
            details.add(invoiceDetailRepository.save(serviceDetail));
            totalAmount = totalAmount.add(serviceTotalPrice);
        }

        invoice.setTotalAmount(totalAmount);
        invoice = invoiceRepository.save(invoice);

        return InvoiceMapper.toDTO(invoice);
    }

    @Override
    @Transactional
    public void importInvoicesFromExcel(MultipartFile file) {
        try (Workbook workbook = new XSSFWorkbook(file.getInputStream())) {
            Sheet sheet = workbook.getSheetAt(0);
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy");
            
            for (int i = 1; i <= sheet.getLastRowNum(); i++) {
                Row row = sheet.getRow(i);
                if (row == null) continue;
                
                String roomNumber = "";
                if (row.getCell(0) != null) {
                    if (row.getCell(0).getCellType() == CellType.STRING) {
                        roomNumber = row.getCell(0).getStringCellValue();
                    } else if (row.getCell(0).getCellType() == CellType.NUMERIC) {
                        roomNumber = String.valueOf((int) row.getCell(0).getNumericCellValue());
                    }
                }
                
                if (roomNumber.isEmpty()) continue;
                
                String monthStr = "";
                if (row.getCell(1) != null) {
                    if (row.getCell(1).getCellType() == CellType.STRING) {
                        monthStr = row.getCell(1).getStringCellValue(); // MM/yyyy
                    } else {
                        throw new AppException(ErrorCode.VALIDATION_ERROR, "Cột tháng (MM/yyyy) phải là định dạng Text tại dòng " + (i+1));
                    }
                }
                
                LocalDate invoiceDate = LocalDate.parse("01/" + monthStr, formatter);
                
                int newElec = row.getCell(2) != null ? (int) row.getCell(2).getNumericCellValue() : 0;
                int newWater = row.getCell(3) != null ? (int) row.getCell(3).getNumericCellValue() : 0;
                
                Contract contract = contractRepository.findActiveContractByRoomNumber(roomNumber).orElse(null);
                if (contract == null) continue;
                
                List<InvoiceCreateDTO.ServiceReadingDTO> readings = new ArrayList<>();
                List<ContractService> activeServices = contractServiceRepository.findByContractId(contract.getId());
                for (ContractService cs : activeServices) {
                    UtilityService us = cs.getUtilityService();
                    InvoiceCreateDTO.ServiceReadingDTO reading = new InvoiceCreateDTO.ServiceReadingDTO();
                    reading.setServiceId(us.getId());
                    if ("Điện".equalsIgnoreCase(us.getName())) {
                        reading.setNewIndicator(newElec);
                        readings.add(reading);
                    } else if ("Nước".equalsIgnoreCase(us.getName())) {
                        reading.setNewIndicator(newWater);
                        readings.add(reading);
                    }
                }
                
                InvoiceCreateDTO dto = new InvoiceCreateDTO();
                dto.setContractId(contract.getId());
                dto.setInvoiceDate(invoiceDate);
                dto.setServiceReadings(readings);
                dto.setExcludedServiceIds(new ArrayList<>());
                
                try {
                    this.createInvoice(dto);
                } catch (Exception e) {
                    System.err.println("Error importing row " + (i+1) + ": " + e.getMessage());
                }
            }
        } catch (Exception e) {
            throw new AppException(ErrorCode.VALIDATION_ERROR, "Lỗi đọc file Excel: " + e.getMessage());
        }
    }

    @Override
    public List<InvoiceDTO> getMyInvoices() {
        String username = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User not found"));
        
        return invoiceRepository.findByContractTenantIdOrderByInvoiceDateDesc(user.getId())
                .stream()
                .map(InvoiceMapper::toDTO)
                .collect(java.util.stream.Collectors.toList());
    }
}
