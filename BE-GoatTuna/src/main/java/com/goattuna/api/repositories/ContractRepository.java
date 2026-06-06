package com.goattuna.api.repositories;

import com.goattuna.api.models.entities.Contract;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.time.LocalDate;

public interface ContractRepository extends JpaRepository<Contract, Long> {
    @Query("SELECT c FROM contracts c JOIN c.tenant t JOIN c.room r WHERE (:keyword IS NULL OR t.fullName LIKE %:keyword% OR t.username LIKE %:keyword% OR r.roomNumber LIKE %:keyword%)")
    Page<Contract> findByKeyword(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT COUNT(c) > 0 FROM contracts c WHERE c.room.id = :roomId AND c.status = 'ACTIVE'")
    boolean existsActiveContractByRoomId(@Param("roomId") Long roomId);

    List<Contract> findByTenantId(Long tenantId);

    @Query("SELECT c FROM contracts c WHERE c.room.roomNumber = :roomNumber AND c.status = 'ACTIVE'")
    java.util.Optional<Contract> findActiveContractByRoomNumber(@Param("roomNumber") String roomNumber);

    long countByStatus(String status);

    List<Contract> findByStatusAndEndDateBetweenOrderByEndDateAsc(String status, LocalDate startDate, LocalDate endDate);
}
