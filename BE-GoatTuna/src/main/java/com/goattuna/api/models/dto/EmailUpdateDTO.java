package com.goattuna.api.models.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.goattuna.api.common.constants.Constant;
import com.goattuna.api.common.constants.MessageConstant;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class EmailUpdateDTO {
    @NotBlank(message = "Email không được để trống")
    @Pattern(regexp = Constant.EMAIL_REGEX, message = MessageConstant.INVALID_EMAIL)
    private String email;
}
