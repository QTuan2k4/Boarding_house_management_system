/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.goattuna.api.models.dto.auth.AuthenticationDTO
 *  com.goattuna.api.models.dto.auth.ChangePasswordDTO
 *  com.goattuna.api.models.dto.auth.ForgotPasswordDTO
 *  com.goattuna.api.models.dto.auth.LoginDTO
 *  com.goattuna.api.models.dto.auth.OtpVerificationDTO
 *  com.goattuna.api.models.dto.auth.RegisterDTO
 *  com.goattuna.api.models.dto.auth.UpdatePasswordDTO
 */
package com.goattuna.api.services;

import com.goattuna.api.models.dto.auth.AuthenticationDTO;
import com.goattuna.api.models.dto.auth.ChangePasswordDTO;
import com.goattuna.api.models.dto.auth.ForgotPasswordDTO;
import com.goattuna.api.models.dto.auth.LoginDTO;
import com.goattuna.api.models.dto.auth.OtpVerificationDTO;
import com.goattuna.api.models.dto.auth.RegisterDTO;
import com.goattuna.api.models.dto.auth.UpdatePasswordDTO;

public interface UserService {
    public void forgotPassword(ForgotPasswordDTO var1);

    public void verifyOtp(OtpVerificationDTO var1);

    public void updatePassword(UpdatePasswordDTO var1);

    public AuthenticationDTO login(LoginDTO var1);

    public void register(RegisterDTO var1);

    public void verifyRegistrationByOtp(OtpVerificationDTO var1);

    public void logout(String var1);

    public void requestChangePasswordOtp(String var1);

    public void changePassword(ChangePasswordDTO var1, String var2);
}
