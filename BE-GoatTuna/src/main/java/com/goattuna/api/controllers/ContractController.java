package com.goattuna.api.controllers;

import com.goattuna.api.models.dto.ContractCreateDTO;
import com.goattuna.api.models.dto.ContractDTO;
import com.goattuna.api.services.IContractService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/contracts")
@RequiredArgsConstructor
public class ContractController {

    private final IContractService contractService;

    @GetMapping
    public Page<ContractDTO> getContracts(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {
        
        Sort sort = direction.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return contractService.getContracts(keyword, pageable);
    }

    @GetMapping("/{id}")
    public ContractDTO getContractById(@PathVariable Long id) {
        return contractService.getContractById(id);
    }

    @PostMapping
    public ContractDTO createContract(@Valid @RequestBody ContractCreateDTO createDTO) {
        return contractService.createContract(createDTO);
    }

    @PutMapping("/{id}")
    public ContractDTO updateContract(
            @PathVariable Long id,
            @Valid @RequestBody ContractCreateDTO updateDTO) {
        return contractService.updateContract(id, updateDTO);
    }

    @PutMapping("/{id}/extend")
    public ContractDTO extendContract(
            @PathVariable Long id,
            @Valid @RequestBody ContractCreateDTO updateDTO) {
        return contractService.extendContract(id, updateDTO);
    }

    @PutMapping("/{id}/terminate")
    public void terminateContract(@PathVariable Long id) {
        contractService.terminateContract(id);
    }

    @GetMapping("/me")
    public java.util.List<ContractDTO> getMyContracts() {
        return contractService.getMyContracts();
    }
}
