/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  lombok.Generated
 *  org.slf4j.Logger
 *  org.slf4j.LoggerFactory
 *  org.springframework.stereotype.Service
 *  com.goattuna.api.common.utils.Util
 *  com.goattuna.api.enums.CacheDuration
 *  com.goattuna.api.enums.ErrorCode
 *  com.goattuna.api.exceptions.AppException
 */
package com.goattuna.api.services.implement;

import lombok.Generated;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import com.goattuna.api.common.utils.Util;
import com.goattuna.api.enums.CacheDuration;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.services.CacheService;
import com.goattuna.api.services.OtpService;

@Service
public class OtpServiceImpl
implements OtpService {
    @Generated
    private static final Logger log = LoggerFactory.getLogger(OtpServiceImpl.class);
    private static final int MAX_DAILY_SEND_REQUESTS = 5;
    private final CacheService cacheService;

    @Override
    public String generateOtp(String email) {
        try {
            String otp = Util.randomNumbers((int)6);
            this.cacheService.put(CacheDuration.CACHE_OTP.getCacheName(), email, otp);
            return otp;
        }
        catch (Exception e) {
            throw new AppException(ErrorCode.OTP_SEND_FAILED);
        }
    }

    @Override
    public boolean isOtpLimitExceeded(String email, String cacheName) {
        Integer requestCount = this.cacheService.fetch(cacheName, email, Integer.class);
        if (requestCount == null) {
            return true;
        }
        return requestCount <= 5;
    }

    @Override
    public void increaseRequestCount(String email, String cacheName) {
        Integer data = this.cacheService.fetch(cacheName, email, Integer.class);
        int requestCount = data == null ? 0 : data;
        this.cacheService.put(cacheName, email, requestCount + 1);
    }

    @Override
    public boolean deleteOtp(String email, String cacheName) {
        try {
            this.cacheService.delete(cacheName, email);
            return true;
        }
        catch (Exception e) {
            log.error("Failed to delete key '{}' from cache '{}'. Reason: {}", new Object[]{email, cacheName, e.getMessage(), e});
            return false;
        }
    }

    @Override
    public String getOtp(String email) {
        return this.cacheService.fetch(CacheDuration.CACHE_OTP.getCacheName(), email, String.class);
    }

    @Override
    public boolean verifyOtp(String inputOtp, String cachedOtp) {
        return cachedOtp.equals(inputOtp);
    }

    @Generated
    public OtpServiceImpl(CacheService cacheService) {
        this.cacheService = cacheService;
    }
}
