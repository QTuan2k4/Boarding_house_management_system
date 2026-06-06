package com.goattuna.api.services.impl;

import com.goattuna.api.config.VNPAYConfig;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.models.entities.Invoice;
import com.goattuna.api.repositories.InvoiceRepository;
import com.goattuna.api.services.IPaymentService;
import com.goattuna.api.services.NotificationService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.*;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements IPaymentService {

    private final VNPAYConfig vnPayConfig;
    private final InvoiceRepository invoiceRepository;
    private final NotificationService notificationService;

    @Override
    public String createVnPayPayment(Long invoiceId, HttpServletRequest request) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Invoice not found"));

        org.springframework.security.core.Authentication auth = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getAuthorities().stream().noneMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            if (!invoice.getContract().getTenant().getUsername().equals(auth.getName())) {
                throw new AppException(ErrorCode.UNAUTHORIZED, "Bạn không có quyền thanh toán hóa đơn này");
            }
        }

        if ("PAID".equals(invoice.getStatus())) {
            throw new RuntimeException("Invoice already paid");
        }

        long amount = invoice.getTotalAmount().longValue() * 100; // VNPAY format (multiply by 100)
        String vnp_TxnRef = invoiceId + "_" + System.currentTimeMillis();

        Map<String, String> vnp_Params = new HashMap<>();
        vnp_Params.put("vnp_Version", "2.1.0");
        vnp_Params.put("vnp_Command", "pay");
        vnp_Params.put("vnp_TmnCode", vnPayConfig.getVnpTmnCode());
        vnp_Params.put("vnp_Amount", String.valueOf(amount));
        vnp_Params.put("vnp_CurrCode", "VND");
        vnp_Params.put("vnp_BankCode", ""); // Empty lets user choose bank on VNPay
        vnp_Params.put("vnp_TxnRef", vnp_TxnRef);
        vnp_Params.put("vnp_OrderInfo", "Thanh toan hoa don " + invoiceId);
        vnp_Params.put("vnp_OrderType", "other");
        vnp_Params.put("vnp_Locale", "vn");
        String returnUrl = vnPayConfig.getVnpReturnUrl();
        if (auth != null && auth.getAuthorities().stream().noneMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            returnUrl = returnUrl.replace("/admin/", "/");
        }
        vnp_Params.put("vnp_ReturnUrl", returnUrl);
        vnp_Params.put("vnp_IpAddr", request.getRemoteAddr());

        Calendar cld = Calendar.getInstance(TimeZone.getTimeZone("Etc/GMT+7"));
        SimpleDateFormat formatter = new SimpleDateFormat("yyyyMMddHHmmss");
        String vnp_CreateDate = formatter.format(cld.getTime());
        vnp_Params.put("vnp_CreateDate", vnp_CreateDate);

        cld.add(Calendar.MINUTE, 15);
        String vnp_ExpireDate = formatter.format(cld.getTime());
        vnp_Params.put("vnp_ExpireDate", vnp_ExpireDate);

        List<String> fieldNames = new ArrayList<>(vnp_Params.keySet());
        Collections.sort(fieldNames);
        StringBuilder hashData = new StringBuilder();
        StringBuilder query = new StringBuilder();
        Iterator<String> itr = fieldNames.iterator();
        while (itr.hasNext()) {
            String fieldName = itr.next();
            String fieldValue = vnp_Params.get(fieldName);
            if ((fieldValue != null) && (fieldValue.length() > 0)) {
                // Build hash data
                hashData.append(fieldName);
                hashData.append('=');
                hashData.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII));
                // Build query
                query.append(URLEncoder.encode(fieldName, StandardCharsets.US_ASCII));
                query.append('=');
                query.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII));
                if (itr.hasNext()) {
                    query.append('&');
                    hashData.append('&');
                }
            }
        }
        String queryUrl = query.toString();
        String vnp_SecureHash = vnPayConfig.hmacSHA512(vnPayConfig.getVnpHashSecret(), hashData.toString());
        queryUrl += "&vnp_SecureHash=" + vnp_SecureHash;
        return vnPayConfig.getVnpUrl() + "?" + queryUrl;
    }

    @Override
    public int handleVnPayCallback(HttpServletRequest request) {
        Map<String, String> fields = new HashMap<>();
        for (Enumeration<String> params = request.getParameterNames(); params.hasMoreElements();) {
            String fieldName = params.nextElement();
            String fieldValue = request.getParameter(fieldName);
            if ((fieldValue != null) && (fieldValue.length() > 0)) {
                fields.put(fieldName, fieldValue);
            }
        }

        String vnp_SecureHash = request.getParameter("vnp_SecureHash");
        fields.remove("vnp_SecureHashType");
        fields.remove("vnp_SecureHash");

        // Compute signature
        List<String> fieldNames = new ArrayList<>(fields.keySet());
        Collections.sort(fieldNames);
        StringBuilder hashData = new StringBuilder();
        Iterator<String> itr = fieldNames.iterator();
        while (itr.hasNext()) {
            String fieldName = itr.next();
            String fieldValue = fields.get(fieldName);
            if ((fieldValue != null) && (fieldValue.length() > 0)) {
                hashData.append(fieldName);
                hashData.append('=');
                hashData.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII));
                if (itr.hasNext()) {
                    hashData.append('&');
                }
            }
        }

        String signValue = vnPayConfig.hmacSHA512(vnPayConfig.getVnpHashSecret(), hashData.toString());
        
        System.out.println("VNPAY Callback HashData: " + hashData.toString());
        System.out.println("VNPAY Callback Expected Sign: " + signValue);
        System.out.println("VNPAY Callback Received Sign: " + vnp_SecureHash);

        if (signValue.equals(vnp_SecureHash)) {
            if ("00".equals(request.getParameter("vnp_TransactionStatus"))) {
                String txnRef = request.getParameter("vnp_TxnRef"); // format: id_timestamp
                Long invoiceId = Long.parseLong(txnRef.split("_")[0]);
                Invoice invoice = invoiceRepository.findById(invoiceId).orElse(null);
                if (invoice != null && !"PAID".equals(invoice.getStatus())) {
                    invoice.setStatus("PAID");
                    invoice.setPaymentMethod("VNPAY");
                    invoice.setPaymentDate(java.time.LocalDateTime.now());
                    invoiceRepository.save(invoice);
                    
                    // Bắn thông báo
                    String monthStr = invoice.getInvoiceDate().getMonthValue() + "/" + invoice.getInvoiceDate().getYear();
                    notificationService.sendSystemNotification(
                            invoice.getContract().getTenant().getId(),
                            "Thanh toán thành công qua VNPAY",
                            "Hóa đơn tháng " + monthStr + " của phòng " + invoice.getContract().getRoom().getRoomNumber() + " đã được thanh toán thành công qua VNPAY.",
                            "BILLING"
                    );
                    
                    System.out.println("VNPAY Transaction Success for Invoice: " + invoiceId);
                    return 1; // Success
                } else {
                    System.out.println("VNPAY Transaction: Invoice not found or already paid: " + invoiceId);
                }
            } else {
                System.out.println("VNPAY Transaction Status is not 00: " + request.getParameter("vnp_TransactionStatus"));
            }
            return 0; // Failed transaction
        } else {
            System.out.println("VNPAY Signature Mismatch!");
            return -1; // Invalid signature
        }
    }
}
