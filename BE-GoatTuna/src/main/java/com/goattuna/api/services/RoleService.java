/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.goattuna.api.models.entities.Role
 */
package com.goattuna.api.services;

import java.util.Optional;
import com.goattuna.api.models.entities.Role;

public interface RoleService {
    public Optional<Role> getByType(String var1);
}
