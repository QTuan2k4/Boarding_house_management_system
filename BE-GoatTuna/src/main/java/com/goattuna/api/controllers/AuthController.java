package com.goattuna.api.controllers;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.goattuna.api.common.base.ApiResponse;
import com.goattuna.api.common.constants.Constant;
import com.goattuna.api.common.constants.MessageConstant;
import com.goattuna.api.models.dto.auth.*;
import com.goattuna.api.services.UserService;
import com.goattuna.api.services.AuthService;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "APIs to handle authentication features")
public class AuthController {
    private final UserService userService;
    private final AuthService authService;

    @PostMapping("/forgot-password")
    public void forgotPassword(@RequestBody ForgotPasswordDTO forgotPasswordDTO) {
        userService.forgotPassword(forgotPasswordDTO);
    }

    @PostMapping("/verify-otp")
    public void verifyOtp(@RequestBody OtpVerificationDTO otpVerificationDTO) {
        userService.verifyOtp(otpVerificationDTO);
    }

    @PostMapping("/reset-password")
    public void resetPassword(@RequestBody UpdatePasswordDTO updatePasswordDTO) {
        userService.updatePassword(updatePasswordDTO);
    }

    @PostMapping("/login")
    @Operation(summary = "Login", description = "API allows user to login using username and password")
    public AuthenticationDTO login(@RequestBody LoginDTO loginDTO) {
        return userService.login(loginDTO);
    }

    @PostMapping("/register")
    public void register(@Valid @RequestBody RegisterDTO registerDTO) {
        userService.register(registerDTO);
    }

    @PostMapping("/verify-registration")
    @ResponseStatus(HttpStatus.CREATED)
    public void verifyRegistrationByOtp(@RequestBody OtpVerificationDTO otpVerificationDTO) {
        userService.verifyRegistrationByOtp(otpVerificationDTO);
    }

    @PostMapping("/refresh-token")
    @Operation(summary = "Refresh Token", description = "Generate new access token using refresh token")
    public TokenDTO refreshToken(@RequestHeader(Constant.REFRESH_TOKEN) String refreshToken) {
        return authService.refreshToken(refreshToken);
    }

    @PostMapping("/logout")
    public void logout(@RequestHeader("Refresh-Token") String refreshToken) {
        userService.logout(refreshToken);
    }

    @PostMapping("/change-password/request-otp")
    @Operation(summary = "Request Change Password OTP", description = "Send OTP to user's email for changing password")
    public void requestChangePasswordOtp(@AuthenticationPrincipal UserDetails userDetails) {
        userService.requestChangePasswordOtp(userDetails.getUsername());
    }

    @PatchMapping("/change-password")
    @Operation(summary = "Change Password", description = "API allows authenticated user to change their own password with OTP verification")
    public void changePassword(
            @Valid @RequestBody ChangePasswordDTO changePasswordDTO,
            @AuthenticationPrincipal UserDetails userDetails) {
        userService.changePassword(changePasswordDTO, userDetails.getUsername());
    }
}