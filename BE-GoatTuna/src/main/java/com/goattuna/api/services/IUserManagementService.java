package com.goattuna.api.services;

import com.goattuna.api.models.dto.UserCreateDTO;
import com.goattuna.api.models.dto.UserDTO;
import com.goattuna.api.models.dto.UserUpdateDTO;
import com.goattuna.api.models.dto.ProfileUpdateDTO;

public interface IUserManagementService {
    UserDTO createUser(UserCreateDTO dto);
    UserDTO updateUser(Long id, UserUpdateDTO dto);
    void deleteUser(Long id);
    UserDTO getUserById(Long id);
    UserDTO getProfile(String username);
    UserDTO updateProfile(String username, ProfileUpdateDTO dto);
    UserDTO updateEmail(String username, String newEmail);
}
