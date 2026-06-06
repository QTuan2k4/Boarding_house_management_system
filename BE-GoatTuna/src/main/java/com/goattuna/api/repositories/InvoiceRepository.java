package com.goattuna.api.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;
import com.goattuna.api.models.entities.Invoice;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long>, JpaSpecificationExecutor<Invoice> {
    @Query("SELECT i FROM invoices i JOIN i.contract c JOIN c.tenant t JOIN c.room r WHERE (:keyword IS NULL OR t.fullName LIKE %:keyword% OR t.username LIKE %:keyword% OR r.roomNumber LIKE %:keyword%)")
    Page<Invoice> findByKeyword(@Param("keyword") String keyword, Pageable pageable);

    java.util.List<Invoice> findByContractTenantIdOrderByInvoiceDateDesc(Long tenantId);

    @Query("SELECT SUM(i.totalAmount) FROM invoices i WHERE i.status = :status AND i.invoiceDate >= :startDate AND i.invoiceDate <= :endDate")
    Optional<BigDecimal> sumTotalAmountByStatusAndInvoiceDateBetween(@Param("status") String status, @Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

    long countByStatus(String status);
}
