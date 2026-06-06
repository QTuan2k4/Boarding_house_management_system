package com.goattuna.api.models.dto.auth;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.goattuna.api.models.dto.UserDTO;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthenticationDTO {
    private String accessToken;
    private String refreshToken;
    private UserDTO user;
}
