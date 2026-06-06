/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  lombok.Generated
 *  org.slf4j.Logger
 *  org.slf4j.LoggerFactory
 *  org.springframework.stereotype.Service
 *  com.goattuna.api.enums.ErrorCode
 *  com.goattuna.api.exceptions.AppException
 *  com.goattuna.api.models.entities.RefreshToken
 *  com.goattuna.api.models.entities.User
 *  com.goattuna.api.repositories.RefreshTokenRepository
 */
package com.goattuna.api.services.implement;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;
import lombok.Generated;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.models.entities.RefreshToken;
import com.goattuna.api.models.entities.User;
import com.goattuna.api.repositories.RefreshTokenRepository;
import com.goattuna.api.services.RefreshTokenService;

@Service
public class RefreshTokenServiceImpl
implements RefreshTokenService {
    @Generated
    private static final Logger log = LoggerFactory.getLogger(RefreshTokenServiceImpl.class);
    private final RefreshTokenRepository refreshTokenRepository;
    private static final int REFRESH_TOKEN_EXPIRY_DAYS = 7;

    @Override
    public String generateRefreshToken(User user) {
        String newToken = UUID.randomUUID().toString();
        LocalDateTime newExpiry = LocalDateTime.now().plusDays(7L);
        Optional<RefreshToken> oldRefreshToken = this.refreshTokenRepository.findByUserId(user.getId());
        if (oldRefreshToken.isPresent()) {
            RefreshToken rf = oldRefreshToken.get();
            rf.setRefreshToken(newToken);
            rf.setExpiredTime(newExpiry);
            rf.setUpdatedAt(LocalDateTime.now());
            rf.setRevokedAt(null);
            rf.setIsRevoked(Boolean.valueOf(false));
            this.refreshTokenRepository.save(rf);
        } else {
            RefreshToken newRefreshToken = RefreshToken.builder().refreshToken(newToken).expiredTime(newExpiry).isRevoked(Boolean.valueOf(false)).user(user).build();
            this.refreshTokenRepository.save(newRefreshToken);
        }
        return newToken;
    }

    @Override
    public RefreshToken findByRefreshToken(String refreshToken) {
        return this.refreshTokenRepository.findByRefreshToken(refreshToken).orElseThrow(() -> {
            log.error("Refresh token [{}] does not exist", refreshToken);
            return new AppException(ErrorCode.INVALID_TOKEN);
        });
    }

    @Override
    public RefreshToken findByRefreshTokenWithAccount(String refreshToken) {
        return this.refreshTokenRepository.findByRefreshToken(refreshToken).orElseThrow(() -> {
            log.error("Refresh token [{}] does not exist", refreshToken);
            return new AppException(ErrorCode.INVALID_TOKEN);
        });
    }

    @Override
    public RefreshToken save(RefreshToken refreshToken) {
        return this.refreshTokenRepository.save(refreshToken);
    }

    @Override
    public RefreshToken validateRefreshToken(String refreshToken) {
        RefreshToken token = this.findByRefreshTokenWithAccount(refreshToken);
        if (token.getIsRevoked() != null && token.getIsRevoked().booleanValue()) {
            log.error("Refresh token [{}] is revoked", refreshToken);
            throw new AppException(ErrorCode.INVALID_TOKEN);
        }
        if (token.getExpiredTime().isBefore(LocalDateTime.now())) {
            log.error("Refresh token [{}] is expired", refreshToken);
            throw new AppException(ErrorCode.INVALID_TOKEN);
        }
        return token;
    }

    @Generated
    public RefreshTokenServiceImpl(RefreshTokenRepository refreshTokenRepository) {
        this.refreshTokenRepository = refreshTokenRepository;
    }
}
