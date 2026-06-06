/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.fasterxml.jackson.core.JsonProcessingException
 */
package com.goattuna.api.services;

import com.fasterxml.jackson.core.JsonProcessingException;

public interface JsonService {
    public <T> T parseDTO(String var1, Class<T> var2) throws JsonProcessingException;
}
