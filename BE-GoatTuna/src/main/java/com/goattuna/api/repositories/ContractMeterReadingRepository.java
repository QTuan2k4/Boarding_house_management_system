package com.goattuna.api.repositories;

import com.goattuna.api.models.entities.ContractMeterReading;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContractMeterReadingRepository extends JpaRepository<ContractMeterReading, Long> {
    List<ContractMeterReading> findByContractId(Long contractId);
    ContractMeterReading findByContractIdAndUtilityServiceId(Long contractId, Long utilityServiceId);
    void deleteByContractId(Long contractId);
}
