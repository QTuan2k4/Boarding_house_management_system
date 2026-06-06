/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.goattuna.api.models.entities.RefreshToken
 *  com.goattuna.api.models.entities.User
 */
package com.goattuna.api.services;

import com.goattuna.api.models.entities.RefreshToken;
import com.goattuna.api.models.entities.User;

public interface RefreshTokenService {
    public String generateRefreshToken(User var1);

    public RefreshToken findByRefreshToken(String var1);

    public RefreshToken findByRefreshTokenWithAccount(String var1);

    public RefreshToken validateRefreshToken(String var1);

    public RefreshToken save(RefreshToken var1);
}
