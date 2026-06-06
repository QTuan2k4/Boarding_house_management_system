/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  lombok.Generated
 *  org.springframework.security.core.userdetails.UserDetails
 *  org.springframework.security.core.userdetails.UserDetailsService
 *  org.springframework.security.core.userdetails.UsernameNotFoundException
 *  org.springframework.stereotype.Service
 *  com.goattuna.api.repositories.UserRepository
 */
package com.goattuna.api.services.implement;

import lombok.Generated;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import com.goattuna.api.repositories.UserRepository;

@Service
public class UserDetailServiceImpl
implements UserDetailsService {
    private final UserRepository userRepository;

    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return (UserDetails)this.userRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException("User not found with: " + username));
    }

    @Generated
    public UserDetailServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
