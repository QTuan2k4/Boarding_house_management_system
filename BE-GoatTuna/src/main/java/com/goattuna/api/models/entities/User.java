package com.goattuna.api.models.entities;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import com.goattuna.api.common.base.BaseEntity;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.util.Collection;
import java.util.Collections;

@Entity(name = "users")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@SQLDelete(sql = "UPDATE users SET status = 'INACTIVE' WHERE id=?")
public class User extends BaseEntity implements UserDetails {
    
    @Column(unique = true, nullable = false, columnDefinition = "VARCHAR(50)")
    private String username;

    @Column(nullable = false, columnDefinition = "VARCHAR(255)")
    private String password;

    @Column(name = "full_name", nullable = false, columnDefinition = "VARCHAR(100)")
    private String fullName;

    @Column(unique = true, nullable = false, columnDefinition = "VARCHAR(15)")
    private String phone;

    @Column(unique = true, columnDefinition = "VARCHAR(100)")
    private String email;

    @Column(name = "identity_card", unique = true, columnDefinition = "VARCHAR(20)")
    private String identityCard;

    @Column(name = "avatar", columnDefinition = "VARCHAR(255)")
    private String avatar;

    @Column(columnDefinition = "VARCHAR(20) DEFAULT 'ACTIVE'")
    private String status;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "role_id")
    private Role role;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        if (role == null) return Collections.emptyList();
        return Collections.singletonList(new SimpleGrantedAuthority(role.getName()));
    }

    @Override
    public boolean isAccountNonExpired() {
        return "ACTIVE".equals(status);
    }

    @Override
    public boolean isAccountNonLocked() {
        return "ACTIVE".equals(status);
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return "ACTIVE".equals(status);
    }

    @Override
    public boolean isEnabled() {
        return "ACTIVE".equals(status);
    }
}
