package com.goattuna.api.services.implement;

import java.time.LocalDateTime;
import java.util.Set;

import com.goattuna.api.enums.CacheDuration;
import com.goattuna.api.models.entities.RefreshToken;
import com.goattuna.api.services.CacheService;
import com.goattuna.api.services.EmailService;
import com.goattuna.api.services.OtpService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.models.dto.auth.AuthenticationDTO;
import com.goattuna.api.models.dto.auth.ChangePasswordDTO;
import com.goattuna.api.models.dto.auth.ForgotPasswordDTO;
import com.goattuna.api.models.dto.auth.LoginDTO;
import com.goattuna.api.models.dto.auth.OtpVerificationDTO;
import com.goattuna.api.models.dto.auth.RegisterDTO;
import com.goattuna.api.models.dto.auth.UpdatePasswordDTO;
import com.goattuna.api.models.entities.Role;
import com.goattuna.api.models.entities.User;
import com.goattuna.api.models.mappers.UserMapper;
import com.goattuna.api.repositories.RoleRepository;
import com.goattuna.api.repositories.UserRepository;
import com.goattuna.api.services.JwtService;
import com.goattuna.api.services.RefreshTokenService;
import com.goattuna.api.services.UserService;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final OtpService otpService;
    private final CacheService cacheService;

    @Override
    public void forgotPassword(ForgotPasswordDTO forgotPasswordDTO) {
        String email = forgotPasswordDTO.getEmail();
        this.userRepository.findByEmail(email).orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User"));
        
        if (!this.otpService.isOtpLimitExceeded(email, CacheDuration.CACHE_RESEND_OTP_REQUEST.getCacheName())) {
            throw new AppException(ErrorCode.OTP_LIMIT_EXCEEDED, "Daily");
        }
        this.emailService.sendOtpByEmail(email);
        this.otpService.increaseRequestCount(email, CacheDuration.CACHE_RESEND_OTP_REQUEST.getCacheName());
    }

    @Override
    public void verifyOtp(OtpVerificationDTO otpVerificationDTO) {
        String email = otpVerificationDTO.getEmail();
        String cachedOtp = this.otpService.getOtp(email);
        
        if (cachedOtp == null || !this.otpService.verifyOtp(otpVerificationDTO.getOtp(), cachedOtp)) {
            throw new AppException(ErrorCode.INVALID_OTP, "Reset Password");
        }
        
        this.cacheService.put(CacheDuration.CACHE_VERIFIED_EMAILS.getCacheName(), email, true);
        this.otpService.deleteOtp(email, CacheDuration.CACHE_OTP.getCacheName());
    }

    @Override
    public void updatePassword(UpdatePasswordDTO updatePasswordDTO) {
        String email = updatePasswordDTO.getEmail();
        Boolean isVerified = this.cacheService.fetch(CacheDuration.CACHE_VERIFIED_EMAILS.getCacheName(), email, Boolean.class);
        
        if (isVerified == null || !isVerified) {
            throw new AppException(ErrorCode.OTP_NOT_VERIFIED);
        }
        
        User user = this.userRepository.findByEmail(email).orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User"));
        user.setPassword(this.passwordEncoder.encode(updatePasswordDTO.getNewPassword()));
        this.userRepository.save(user);
        
        this.cacheService.delete(CacheDuration.CACHE_VERIFIED_EMAILS.getCacheName(), email);
    }

    @Override
    public AuthenticationDTO login(LoginDTO loginDTO) {
        User user = this.userRepository.findByUsername(loginDTO.getUsername()).orElseThrow(() -> new AppException(ErrorCode.INVALID_CREDENTIALS));
        if (!this.passwordEncoder.matches(loginDTO.getPassword(), user.getPassword())) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
        Set<String> roles = Set.of(user.getRole().getName());
        String accessToken = this.jwtService.generateToken(String.valueOf(user.getId()), user.getUsername(), roles);
        String refreshToken = this.refreshTokenService.generateRefreshToken(user);
        return AuthenticationDTO.builder().accessToken(accessToken).refreshToken(refreshToken).user(this.userMapper.toDto(user)).build();
    }

    @Override
    public void register(RegisterDTO registerDTO) {
        if (this.userRepository.findByUsername(registerDTO.getUsername()).isPresent()) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS, "Username");
        }
        Role userRole = this.roleRepository.findByName("ROLE_USER").orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Default role"));
        
        User newUser = User.builder()
            .username(registerDTO.getUsername())
            .password(this.passwordEncoder.encode(registerDTO.getPassword()))
            .fullName(registerDTO.getFullName())
            .phone(registerDTO.getPhone())
            .email(registerDTO.getEmail())
            .identityCard(registerDTO.getIdentityCard())
            .status("ACTIVE")
            .role(userRole)
            .build();
        this.userRepository.save(newUser);
    }

    @Override
    public void verifyRegistrationByOtp(OtpVerificationDTO otpVerificationDTO) {
        String email = otpVerificationDTO.getEmail();
        String cachedOtp = this.otpService.getOtp(email);
        
        if (cachedOtp == null || !this.otpService.verifyOtp(otpVerificationDTO.getOtp(), cachedOtp)) {
            throw new AppException(ErrorCode.INVALID_OTP, "Registration");
        }
        
        User user = this.userRepository.findByEmail(email).orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User"));
        user.setStatus("ACTIVE");
        this.userRepository.save(user);
        this.otpService.deleteOtp(email, CacheDuration.CACHE_OTP.getCacheName());
    }

    @Override
    public void logout(String refreshToken) {
        RefreshToken token = this.refreshTokenService.findByRefreshToken(refreshToken);
        token.setIsRevoked(true);
        token.setRevokedAt(LocalDateTime.now());
        this.refreshTokenService.save(token);
    }

    @Override
    public void requestChangePasswordOtp(String username) {
        User user = this.userRepository.findByUsername(username).orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User"));
        
        if (!this.otpService.isOtpLimitExceeded(user.getEmail(), CacheDuration.CACHE_RESEND_OTP_REQUEST.getCacheName())) {
            throw new AppException(ErrorCode.OTP_LIMIT_EXCEEDED, "Daily");
        }
        this.emailService.sendOtpByEmail(user.getEmail());
        this.otpService.increaseRequestCount(user.getEmail(), CacheDuration.CACHE_RESEND_OTP_REQUEST.getCacheName());
    }

    @Override
    public void changePassword(ChangePasswordDTO changePasswordDTO, String username) {
        User user = this.userRepository.findByUsername(username).orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User"));
        
        if (!this.passwordEncoder.matches(changePasswordDTO.getCurrentPassword(), user.getPassword())) {
            throw new AppException(ErrorCode.INVALID_CURRENT_PASSWORD);
        }
        if (!changePasswordDTO.getNewPassword().equals(changePasswordDTO.getConfirmPassword())) {
            throw new AppException(ErrorCode.PASSWORD_MISMATCH);
        }
        if (changePasswordDTO.getNewPassword().equals(changePasswordDTO.getCurrentPassword())) {
            throw new AppException(ErrorCode.PASSWORD_SAME_AS_OLD);
        }
        
        String cachedOtp = this.otpService.getOtp(user.getEmail());
        if (cachedOtp == null || !this.otpService.verifyOtp(changePasswordDTO.getOtp(), cachedOtp)) {
            throw new AppException(ErrorCode.INVALID_OTP, "Change password");
        }
        
        user.setPassword(this.passwordEncoder.encode(changePasswordDTO.getNewPassword()));
        this.userRepository.save(user);
        this.otpService.deleteOtp(user.getEmail(), CacheDuration.CACHE_OTP.getCacheName());
    }
}
