/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.goattuna.api.models.dto.auth.TokenDTO
 */
package com.goattuna.api.services;

import com.goattuna.api.models.dto.auth.TokenDTO;

public interface AuthService {
    public TokenDTO refreshToken(String var1);
}
