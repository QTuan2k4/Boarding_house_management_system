/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  lombok.Generated
 *  org.springframework.stereotype.Service
 *  com.goattuna.api.models.dto.auth.TokenDTO
 *  com.goattuna.api.models.entities.RefreshToken
 *  com.goattuna.api.models.entities.User
 */
package com.goattuna.api.services.implement;

import java.util.Set;
import lombok.Generated;
import org.springframework.stereotype.Service;
import com.goattuna.api.models.dto.auth.TokenDTO;
import com.goattuna.api.models.entities.RefreshToken;
import com.goattuna.api.models.entities.User;
import com.goattuna.api.services.AuthService;
import com.goattuna.api.services.JwtService;
import com.goattuna.api.services.RefreshTokenService;

@Service
public class AuthServiceImpl
implements AuthService {
    private final RefreshTokenService refreshTokenService;
    private final JwtService jwtService;

    @Override
    public TokenDTO refreshToken(String refreshToken) {
        RefreshToken token = this.refreshTokenService.findByRefreshToken(refreshToken);
        User user = token.getUser();
        Set<String> roleNames = Set.of(user.getRole().getName());
        String newAccessToken = this.jwtService.generateToken(String.valueOf(user.getId()), user.getUsername(), roleNames);
        String newRefreshToken = this.refreshTokenService.generateRefreshToken(user);
        return TokenDTO.builder().accessToken(newAccessToken).refreshToken(newRefreshToken).build();
    }

    @Generated
    public AuthServiceImpl(RefreshTokenService refreshTokenService, JwtService jwtService) {
        this.refreshTokenService = refreshTokenService;
        this.jwtService = jwtService;
    }
}
