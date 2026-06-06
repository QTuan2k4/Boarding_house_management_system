package com.goattuna.api.controllers;

import com.goattuna.api.models.dto.PaymentResponseDTO;
import com.goattuna.api.services.IPaymentService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final IPaymentService paymentService;

    @GetMapping("/vnpay/create/{invoiceId}")
    public PaymentResponseDTO createPayment(@PathVariable Long invoiceId, HttpServletRequest request) {
        String paymentUrl = paymentService.createVnPayPayment(invoiceId, request);
        return PaymentResponseDTO.builder().paymentUrl(paymentUrl).build();
    }

    @GetMapping("/vnpay/callback")
    public int handleCallback(HttpServletRequest request) {
        // returns 1 for success, 0 for failure, -1 for invalid signature
        return paymentService.handleVnPayCallback(request);
    }
}
