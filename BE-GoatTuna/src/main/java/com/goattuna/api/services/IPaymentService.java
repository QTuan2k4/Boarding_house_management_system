package com.goattuna.api.services;

import jakarta.servlet.http.HttpServletRequest;

public interface IPaymentService {
    String createVnPayPayment(Long invoiceId, HttpServletRequest request);
    int handleVnPayCallback(HttpServletRequest request);
}
