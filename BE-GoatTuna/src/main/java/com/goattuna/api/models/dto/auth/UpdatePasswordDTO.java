package com.goattuna.api.models.dto.auth;

import jakarta.validation.constraints.Pattern;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import com.goattuna.api.common.constants.Constant;
import com.goattuna.api.common.constants.MessageConstant;

@Data
@RequiredArgsConstructor
public class UpdatePasswordDTO {
    @Pattern(regexp = Constant.PASSWORD_REGEX, message = MessageConstant.INVALID_PASSWORD)
    private String newPassword;
    private String email;
}