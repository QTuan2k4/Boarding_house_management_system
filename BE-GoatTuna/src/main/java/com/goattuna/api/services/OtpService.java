/*
 * Decompiled with CFR 0.152.
 */
package com.goattuna.api.services;

public interface OtpService {
    public String generateOtp(String var1);

    public boolean isOtpLimitExceeded(String var1, String var2);

    public void increaseRequestCount(String var1, String var2);

    public boolean deleteOtp(String var1, String var2);

    public String getOtp(String var1);

    public boolean verifyOtp(String var1, String var2);
}
