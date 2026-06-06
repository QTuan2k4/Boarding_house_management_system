/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  io.jsonwebtoken.Claims
 *  io.jsonwebtoken.JwtException
 *  io.jsonwebtoken.Jwts
 *  io.jsonwebtoken.security.Keys
 *  jakarta.servlet.http.HttpServletRequest
 *  lombok.Generated
 *  org.slf4j.Logger
 *  org.slf4j.LoggerFactory
 *  org.springframework.beans.factory.annotation.Value
 *  org.springframework.stereotype.Service
 */
package com.goattuna.api.services.implement;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Collection;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import javax.crypto.SecretKey;
import lombok.Generated;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import com.goattuna.api.services.JwtService;

@Service
public class JwtServiceImpl
implements JwtService {
    @Generated
    private static final Logger log = LoggerFactory.getLogger(JwtServiceImpl.class);
    private final SecretKey key;

    public JwtServiceImpl(@Value(value="${JWT_SECRET}") String SECRET_KEY) {
        this.key = Keys.hmacShaKeyFor((byte[])SECRET_KEY.getBytes(StandardCharsets.UTF_8));
    }

    @Override
    public String generateToken(String id, String email, Set<String> roles) {
        return Jwts.builder().subject(id).claim("email", email).claim("roles", roles).issuedAt(new Date()).expiration(new Date(System.currentTimeMillis() + 3600000L)).signWith((Key)this.key).compact();
    }

    @Override
    public String getToken(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7);
        }
        return null;
    }

    @Override
    public boolean validateToken(String token) {
        try {
            this.extractClaims(token);
            return true;
        }
        catch (JwtException | IllegalArgumentException e) {
            log.error("Fail to validate token: {}", e.getMessage(), e);
            return false;
        }
    }

    @Override
    public Claims extractClaims(String token) {
        return (Claims)Jwts.parser().verifyWith(this.key).build().parseSignedClaims((CharSequence)token).getPayload();
    }

    @Override
    public String extractId(String token) {
        return this.extractClaims(token).getSubject();
    }

    @Override
    public Set<String> extractRoles(String token) {
        return new HashSet<String>((Collection)this.extractClaims(token).get("roles", List.class));
    }

    @Override
    public String extractEmail(String token) {
        return (String)this.extractClaims(token).get("email", String.class);
    }
}
