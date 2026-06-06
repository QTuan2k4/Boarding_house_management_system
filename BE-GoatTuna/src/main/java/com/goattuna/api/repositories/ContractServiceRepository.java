package com.goattuna.api.repositories;

import com.goattuna.api.models.entities.ContractService;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContractServiceRepository extends JpaRepository<ContractService, Long> {
    List<ContractService> findByContractId(Long contractId);
    void deleteByContractId(Long contractId);
}
