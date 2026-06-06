/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.fasterxml.jackson.core.JsonProcessingException
 *  com.fasterxml.jackson.databind.ObjectMapper
 *  lombok.Generated
 *  org.springframework.stereotype.Service
 */
package com.goattuna.api.services.implement;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Generated;
import org.springframework.stereotype.Service;
import com.goattuna.api.services.JsonService;

@Service
public class JsonServiceImpl
implements JsonService {
    private final ObjectMapper objectMapper;

    @Override
    public <T> T parseDTO(String rawJson, Class<T> targetType) throws JsonProcessingException {
        return (T)this.objectMapper.readValue(rawJson, targetType);
    }

    @Generated
    public JsonServiceImpl(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }
}
