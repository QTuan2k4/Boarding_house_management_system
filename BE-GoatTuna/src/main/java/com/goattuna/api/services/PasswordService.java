/*
 * Decompiled with CFR 0.152.
 */
package com.goattuna.api.services;

public interface PasswordService {
    public String encryptPassword(String var1);

    public boolean matches(String var1, String var2);
}
