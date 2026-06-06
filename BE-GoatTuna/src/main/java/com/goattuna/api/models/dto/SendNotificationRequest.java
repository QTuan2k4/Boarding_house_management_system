package com.goattuna.api.models.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SendNotificationRequest {
    @NotBlank(message = "Title cannot be blank")
    private String title;

    @NotBlank(message = "Content cannot be blank")
    private String content;

    private String type; // GENERAL, BILLING, CONTRACT

    private Long userId; // If null, send to all users
}
