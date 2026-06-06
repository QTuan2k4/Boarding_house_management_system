package com.goattuna.api.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;
import com.goattuna.api.models.entities.User;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long>, JpaSpecificationExecutor<User> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    Optional<User> findByPhone(String phone);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);
    boolean existsByIdentityCard(String identityCard);

    @org.springframework.data.jpa.repository.Query("SELECT u FROM users u JOIN u.role r WHERE r.name = 'ROLE_USER' AND (:status IS NULL OR u.status = :status) AND (:keyword IS NULL OR u.fullName LIKE %:keyword% OR u.phone LIKE %:keyword% OR u.identityCard LIKE %:keyword%)")
    org.springframework.data.domain.Page<User> findTenantsByKeyword(@org.springframework.data.repository.query.Param("keyword") String keyword, @org.springframework.data.repository.query.Param("status") String status, org.springframework.data.domain.Pageable pageable);
}
