package com.goattuna.api.repositories;

import com.goattuna.api.models.entities.UtilityService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UtilityServiceRepository extends JpaRepository<UtilityService, Long> {
    Page<UtilityService> findByNameContainingIgnoreCase(String name, Pageable pageable);
    boolean existsByName(String name);
}
