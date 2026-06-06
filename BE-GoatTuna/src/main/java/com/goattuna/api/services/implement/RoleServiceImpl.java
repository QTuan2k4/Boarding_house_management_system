/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  lombok.Generated
 *  org.springframework.stereotype.Service
 *  com.goattuna.api.models.entities.Role
 *  com.goattuna.api.repositories.RoleRepository
 */
package com.goattuna.api.services.implement;

import java.util.Optional;
import lombok.Generated;
import org.springframework.stereotype.Service;
import com.goattuna.api.models.entities.Role;
import com.goattuna.api.repositories.RoleRepository;
import com.goattuna.api.services.RoleService;

@Service
public class RoleServiceImpl
implements RoleService {
    private final RoleRepository roleRepository;

    @Override
    public Optional<Role> getByType(String name) {
        return this.roleRepository.findByName(name);
    }

    @Generated
    public RoleServiceImpl(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }
}
