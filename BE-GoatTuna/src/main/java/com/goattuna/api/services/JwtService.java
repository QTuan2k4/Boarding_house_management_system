/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  io.jsonwebtoken.Claims
 *  jakarta.servlet.http.HttpServletRequest
 */
package com.goattuna.api.services;

import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletRequest;
import java.util.Set;

public interface JwtService {
    public String generateToken(String var1, String var2, Set<String> var3);

    public String getToken(HttpServletRequest var1);

    public Claims extractClaims(String var1);

    public boolean validateToken(String var1);

    public String extractId(String var1);

    public Set<String> extractRoles(String var1);

    public String extractEmail(String var1);
}
