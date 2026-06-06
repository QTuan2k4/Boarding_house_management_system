package com.goattuna.api.services.impl;

import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.models.dto.UserCreateDTO;
import com.goattuna.api.models.dto.UserDTO;
import com.goattuna.api.models.dto.UserUpdateDTO;
import com.goattuna.api.models.dto.ProfileUpdateDTO;
import com.goattuna.api.models.entities.Role;
import com.goattuna.api.models.entities.User;
import com.goattuna.api.models.mappers.UserMapper;
import com.goattuna.api.repositories.RoleRepository;
import com.goattuna.api.repositories.UserRepository;
import com.goattuna.api.services.IUserManagementService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserManagementServiceImpl implements IUserManagementService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDTO createUser(UserCreateDTO dto) {
        if (userRepository.existsByUsername(dto.getUsername())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "Tên đăng nhập");
        }
        if (userRepository.existsByPhone(dto.getPhone())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "Số điện thoại");
        }
        if (dto.getEmail() != null && !dto.getEmail().isEmpty() && userRepository.existsByEmail(dto.getEmail())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "Email");
        }
        if (dto.getIdentityCard() != null && !dto.getIdentityCard().isEmpty() && userRepository.existsByIdentityCard(dto.getIdentityCard())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "CCCD");
        }

        Role userRole = roleRepository.findByName("ROLE_USER")
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Quyền ROLE_USER"));

        String rawPassword = (dto.getPassword() != null && !dto.getPassword().isEmpty()) ? dto.getPassword() : "Zxcvbnm1@";
        
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setFullName(dto.getFullName());
        user.setPhone(dto.getPhone());
        user.setEmail(dto.getEmail());
        user.setIdentityCard(dto.getIdentityCard());
        user.setRole(userRole);
        user.setStatus("ACTIVE");

        User savedUser = userRepository.save(user);
        return userMapper.toDto(savedUser);
    }

    @Override
    public UserDTO updateUser(Long id, UserUpdateDTO dto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Người dùng"));

        if (!user.getPhone().equals(dto.getPhone()) && userRepository.existsByPhone(dto.getPhone())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "Số điện thoại");
        }
        if (dto.getEmail() != null && !dto.getEmail().isEmpty() && !dto.getEmail().equals(user.getEmail()) && userRepository.existsByEmail(dto.getEmail())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "Email");
        }
        if (dto.getIdentityCard() != null && !dto.getIdentityCard().isEmpty() && !dto.getIdentityCard().equals(user.getIdentityCard()) && userRepository.existsByIdentityCard(dto.getIdentityCard())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "CCCD");
        }

        user.setFullName(dto.getFullName());
        user.setPhone(dto.getPhone());
        user.setEmail(dto.getEmail());
        user.setIdentityCard(dto.getIdentityCard());
        user.setAvatar(dto.getAvatar());
        if (dto.getStatus() != null && !dto.getStatus().isEmpty()) {
            user.setStatus(dto.getStatus());
        }

        User updatedUser = userRepository.save(user);
        return userMapper.toDto(updatedUser);
    }

    @Override
    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Người dùng"));
        user.setStatus("INACTIVE");
        userRepository.save(user);
    }

    @Override
    public UserDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Người dùng"));
        return userMapper.toDto(user);
    }

    @Override
    public UserDTO getProfile(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Người dùng"));
        return userMapper.toDto(user);
    }

    @Override
    public UserDTO updateProfile(String username, ProfileUpdateDTO dto) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Người dùng"));

        if (!user.getPhone().equals(dto.getPhone()) && userRepository.existsByPhone(dto.getPhone())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "Số điện thoại");
        }
        if (dto.getIdentityCard() != null && !dto.getIdentityCard().isEmpty() && !dto.getIdentityCard().equals(user.getIdentityCard()) && userRepository.existsByIdentityCard(dto.getIdentityCard())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "CCCD");
        }

        user.setFullName(dto.getFullName());
        user.setPhone(dto.getPhone());
        user.setIdentityCard(dto.getIdentityCard());
        if (dto.getAvatar() != null) {
            user.setAvatar(dto.getAvatar());
        }

        User updatedUser = userRepository.save(user);
        return userMapper.toDto(updatedUser);
    }

    @Override
    public UserDTO updateEmail(String username, String newEmail) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Người dùng"));

        if (newEmail != null && !newEmail.isEmpty() && !newEmail.equals(user.getEmail()) && userRepository.existsByEmail(newEmail)) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "Email");
        }

        user.setEmail(newEmail);
        User updatedUser = userRepository.save(user);
        return userMapper.toDto(updatedUser);
    }
}
