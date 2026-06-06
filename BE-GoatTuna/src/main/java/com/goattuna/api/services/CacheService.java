/*
 * Decompiled with CFR 0.152.
 */
package com.goattuna.api.services;

public interface CacheService {
    public <T> T fetch(String var1, Object var2, Class<T> var3);

    public boolean put(String var1, Object var2, Object var3);

    public boolean delete(String var1, Object var2);
}
