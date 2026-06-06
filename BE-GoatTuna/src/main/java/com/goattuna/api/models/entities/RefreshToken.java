package com.goattuna.api.models.entities;

import jakarta.persistence.*;
import lombok.*;
import com.goattuna.api.common.base.BaseEntity;

import java.time.LocalDateTime;

@Entity(name = "refresh_tokens")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RefreshToken extends BaseEntity {

    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id", unique = true)
    private User user;

    @Column(name = "refresh_token", nullable = false, unique = true, columnDefinition = "VARCHAR(255)")
    private String refreshToken;

    @Column(name = "expired_time", nullable = false)
    private LocalDateTime expiredTime;

    @Column(name = "is_revoked", columnDefinition = "BOOLEAN DEFAULT FALSE")
    private Boolean isRevoked;

    @Column(name = "revoked_at")
    private LocalDateTime revokedAt;
}
