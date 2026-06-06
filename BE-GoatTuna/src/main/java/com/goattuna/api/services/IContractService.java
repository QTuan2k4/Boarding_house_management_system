package com.goattuna.api.services;

import com.goattuna.api.models.dto.ContractCreateDTO;
import com.goattuna.api.models.dto.ContractDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface IContractService {
    Page<ContractDTO> getContracts(String keyword, Pageable pageable);
    ContractDTO getContractById(Long id);
    ContractDTO createContract(ContractCreateDTO createDTO);
    ContractDTO updateContract(Long id, ContractCreateDTO updateDTO);
    ContractDTO extendContract(Long id, ContractCreateDTO updateDTO); // Reusing CreateDTO or specific ExtendDTO
    void terminateContract(Long id);
    java.util.List<ContractDTO> getMyContracts();
}
