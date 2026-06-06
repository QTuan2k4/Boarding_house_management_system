/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  lombok.Generated
 *  org.springframework.security.crypto.password.PasswordEncoder
 *  org.springframework.stereotype.Service
 */
package com.goattuna.api.services.implement;

import lombok.Generated;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.goattuna.api.services.PasswordService;

@Service
public class PasswordServiceImpl
implements PasswordService {
    private final PasswordEncoder passwordEncoder;

    @Override
    public String encryptPassword(String password) {
        return this.passwordEncoder.encode((CharSequence)password);
    }

    @Override
    public boolean matches(String password, String encodedPassword) {
        return this.passwordEncoder.matches((CharSequence)password, encodedPassword);
    }

    @Generated
    public PasswordServiceImpl(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }
}
