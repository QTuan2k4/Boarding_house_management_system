package com.goattuna.api.config.initializers;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import com.goattuna.api.models.entities.User;
import com.goattuna.api.models.entities.Role;
import com.goattuna.api.repositories.UserRepository;
import com.goattuna.api.repositories.RoleRepository;
import com.goattuna.api.services.PasswordService;

import java.util.Objects;
import java.util.Set;

@Component
@RequiredArgsConstructor
@Slf4j
public class ApplicationInitialize implements CommandLineRunner {
    private static final String ADMIN_USERNAME = "admin";
    private static final String ADMIN_PASSWORD = "123qweQWE";
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordService passwordService;

    @Override
    public void run(String... args) throws Exception {
        try {
            if (userRepository.existsByUsername(ADMIN_USERNAME))
                return;
            Role role = roleRepository.findByName("ROLE_ADMIN").orElse(null);
            if (role == null) return;
            
            User user = new User();
            user.setUsername(ADMIN_USERNAME);
            user.setFullName("System Admin");
            user.setPhone("0000000000");
            user.setEmail("admin@boardinghouse.com");
            user.setPassword(passwordService.encryptPassword(ADMIN_PASSWORD));
            user.setStatus("ACTIVE");
            user.setRole(role);
            userRepository.save(user);
    }catch (Exception e){
            log.error("Failed to create default admin account", e);
        }
    }
}
