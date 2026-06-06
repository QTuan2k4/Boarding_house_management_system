package com.goattuna.api.controllers;

import com.goattuna.api.models.dto.UserCreateDTO;
import com.goattuna.api.models.dto.UserDTO;
import com.goattuna.api.models.dto.UserUpdateDTO;
import com.goattuna.api.models.dto.ProfileUpdateDTO;
import com.goattuna.api.models.dto.EmailUpdateDTO;
import com.goattuna.api.models.entities.User;
import com.goattuna.api.models.mappers.UserMapper;
import com.goattuna.api.repositories.UserRepository;
import com.goattuna.api.services.IUserManagementService;
import com.goattuna.api.services.ImageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.MediaType;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final IUserManagementService userManagementService;
    private final ImageService imageService;

    @GetMapping("/tenants")
    public Page<UserDTO> getTenants(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false, defaultValue = "ACTIVE") String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "fullName") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {
        
        Sort sort = direction.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        // If status is "ALL", pass null to repository to ignore status filter
        String statusFilter = "ALL".equalsIgnoreCase(status) ? null : status;
        
        Page<User> users = userRepository.findTenantsByKeyword(keyword, statusFilter, pageable);
        
        return users.map(userMapper::toDto);
    }

    @PostMapping
    public UserDTO createUser(@Valid @RequestBody UserCreateDTO dto) {
        return userManagementService.createUser(dto);
    }

    @PutMapping("/{id}")
    public UserDTO updateUser(@PathVariable Long id, @Valid @RequestBody UserUpdateDTO dto) {
        return userManagementService.updateUser(id, dto);
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userManagementService.deleteUser(id);
    }

    @GetMapping("/{id}")
    public UserDTO getUserById(@PathVariable Long id) {
        return userManagementService.getUserById(id);
    }

    @GetMapping("/profile")
    public UserDTO getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        return userManagementService.getProfile(userDetails.getUsername());
    }

    @PutMapping("/profile")
    public UserDTO updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ProfileUpdateDTO dto) {
        return userManagementService.updateProfile(userDetails.getUsername(), dto);
    }

    @PutMapping("/profile/email")
    public UserDTO updateEmail(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody EmailUpdateDTO dto) {
        return userManagementService.updateEmail(userDetails.getUsername(), dto.getEmail());
    }

    @PostMapping(value = "/profile/avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public String uploadAvatar(@RequestParam("file") MultipartFile file) {
        return imageService.imagePath(file);
    }
}
