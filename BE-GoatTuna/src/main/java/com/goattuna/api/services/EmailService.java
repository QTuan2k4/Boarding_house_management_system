/*
 * Decompiled with CFR 0.152.
 */
package com.goattuna.api.services;

public interface EmailService {
    public boolean sendOtpByEmail(String email);
    public void sendEmail(String to, String subject, String body);
}
