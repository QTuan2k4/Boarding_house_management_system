/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  lombok.Generated
 *  org.springframework.cache.Cache
 *  org.springframework.cache.CacheManager
 *  org.springframework.stereotype.Service
 */
package com.goattuna.api.services.implement;

import lombok.Generated;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.stereotype.Service;
import com.goattuna.api.services.CacheService;

@Service
public class CacheServiceImpl
implements CacheService {
    private final CacheManager cacheManager;

    @Override
    public <T> T fetch(String cacheName, Object key, Class<T> type) {
        Cache cache = this.cacheManager.getCache(cacheName);
        return (T)(cache != null ? cache.get(key, type) : null);
    }

    @Override
    public boolean put(String cacheName, Object key, Object value) {
        Cache cache = this.cacheManager.getCache(cacheName);
        if (cache != null) {
            cache.put(key, value);
            return true;
        }
        return false;
    }

    @Override
    public boolean delete(String cacheName, Object key) {
        Cache cache = this.cacheManager.getCache(cacheName);
        if (cache != null) {
            cache.evict(key);
            return true;
        }
        return false;
    }

    @Generated
    public CacheServiceImpl(CacheManager cacheManager) {
        this.cacheManager = cacheManager;
    }
}
