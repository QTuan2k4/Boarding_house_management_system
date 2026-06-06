package com.goattuna.api.services.impl;

import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.models.dto.ContractCreateDTO;
import com.goattuna.api.models.dto.ContractDTO;
import com.goattuna.api.models.entities.*;
import com.goattuna.api.models.mappers.ContractMapper;
import com.goattuna.api.repositories.*;
import com.goattuna.api.services.IContractService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContractServiceImpl implements IContractService {

    private final ContractRepository contractRepository;
    private final UserRepository userRepository;
    private final RoomRepository roomRepository;
    private final UtilityServiceRepository utilityServiceRepository;
    private final ContractServiceRepository contractServiceRepository;
    private final ContractMeterReadingRepository contractMeterReadingRepository;

    @Override
    public Page<ContractDTO> getContracts(String keyword, Pageable pageable) {
        Page<Contract> contracts = contractRepository.findByKeyword(keyword, pageable);
        return contracts.map(contract -> {
            List<ContractService> services = contractServiceRepository.findByContractId(contract.getId());
            List<ContractMeterReading> readings = contractMeterReadingRepository.findByContractId(contract.getId());
            return ContractMapper.toDTO(contract, services, readings);
        });
    }

    @Override
    public ContractDTO getContractById(Long id) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Contract"));
        List<ContractService> services = contractServiceRepository.findByContractId(contract.getId());
        List<ContractMeterReading> readings = contractMeterReadingRepository.findByContractId(contract.getId());
        return ContractMapper.toDTO(contract, services, readings);
    }

    @Override
    @Transactional
    public ContractDTO createContract(ContractCreateDTO createDTO) {
        if (contractRepository.existsActiveContractByRoomId(createDTO.getRoomId())) {
            throw new AppException(ErrorCode.OPERATION_NOT_ALLOWED, "Room is already rented");
        }

        User tenant = userRepository.findById(createDTO.getTenantId())
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Tenant"));
        Room room = roomRepository.findById(createDTO.getRoomId())
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Room"));

        Contract contract = Contract.builder()
                .tenant(tenant)
                .room(room)
                .startDate(createDTO.getStartDate())
                .endDate(createDTO.getEndDate())
                .deposit(createDTO.getDeposit())
                .status("ACTIVE")
                .build();
        contract = contractRepository.save(contract);
        
        // Cập nhật trạng thái phòng
        room.setStatus("OCCUPIED");
        roomRepository.save(room);

        // Lưu dịch vụ đi kèm
        if (createDTO.getServiceIds() != null) {
            for (Long serviceId : createDTO.getServiceIds()) {
                UtilityService utilityService = utilityServiceRepository.findById(serviceId)
                        .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Service"));
                ContractService cs = ContractService.builder()
                        .contract(contract)
                        .utilityService(utilityService)
                        .build();
                contractServiceRepository.save(cs);
            }
        }

        // Lưu chỉ số
        if (createDTO.getMeterReadings() != null) {
            for (ContractDTO.MeterReadingDTO readingDTO : createDTO.getMeterReadings()) {
                UtilityService utilityService = utilityServiceRepository.findById(readingDTO.getServiceId())
                        .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Service"));
                ContractMeterReading cmr = ContractMeterReading.builder()
                        .contract(contract)
                        .utilityService(utilityService)
                        .indicator(readingDTO.getIndicator())
                        .build();
                contractMeterReadingRepository.save(cmr);
            }
        }

        return getContractById(contract.getId());
    }

    @Override
    @Transactional
    public ContractDTO updateContract(Long id, ContractCreateDTO updateDTO) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Hợp đồng không tồn tại"));
                
        if (!"ACTIVE".equals(contract.getStatus())) {
            throw new AppException(ErrorCode.VALIDATION_ERROR, "Chỉ có thể sửa hợp đồng đang hiệu lực");
        }

        contract.setStartDate(updateDTO.getStartDate());
        contract.setEndDate(updateDTO.getEndDate());
        contract.setDeposit(updateDTO.getDeposit());
        contract = contractRepository.save(contract);

        // Delete old services
        List<ContractService> oldServices = contractServiceRepository.findByContractId(contract.getId());
        contractServiceRepository.deleteAll(oldServices);
        
        // Add new services
        if (updateDTO.getServiceIds() != null) {
            for (Long serviceId : updateDTO.getServiceIds()) {
                UtilityService utilityService = utilityServiceRepository.findById(serviceId)
                        .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Service"));
                ContractService cs = ContractService.builder()
                        .contract(contract)
                        .utilityService(utilityService)
                        .build();
                contractServiceRepository.save(cs);
            }
        }

        // Delete old readings
        List<ContractMeterReading> oldReadings = contractMeterReadingRepository.findByContractId(contract.getId());
        contractMeterReadingRepository.deleteAll(oldReadings);

        // Add new readings
        if (updateDTO.getMeterReadings() != null) {
            for (ContractDTO.MeterReadingDTO readingDTO : updateDTO.getMeterReadings()) {
                UtilityService utilityService = utilityServiceRepository.findById(readingDTO.getServiceId())
                        .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Service"));
                ContractMeterReading cmr = ContractMeterReading.builder()
                        .contract(contract)
                        .utilityService(utilityService)
                        .indicator(readingDTO.getIndicator())
                        .build();
                contractMeterReadingRepository.save(cmr);
            }
        }

        return getContractById(contract.getId());
    }

    @Override
    @Transactional
    public ContractDTO extendContract(Long id, ContractCreateDTO updateDTO) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Contract"));
        contract.setEndDate(updateDTO.getEndDate());
        // For simplicity, we just update the end date.
        // In real system, we might record an extension history.
        contract = contractRepository.save(contract);
        return getContractById(contract.getId());
    }

    @Override
    @Transactional
    public void terminateContract(Long id) {
        Contract contract = contractRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Contract"));
        contract.setStatus("TERMINATED");
        contractRepository.save(contract);
        
        // Set room status back to available
        Room room = contract.getRoom();
        room.setStatus("AVAILABLE");
        roomRepository.save(room);
    }

    @Override
    public List<ContractDTO> getMyContracts() {
        org.springframework.security.core.Authentication auth = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new AppException(ErrorCode.UNAUTHENTICATED, "User not authenticated");
        }
        String username = auth.getName();
        User tenant = userRepository.findByUsername(username)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "Tenant"));
        
        List<Contract> contracts = contractRepository.findByTenantId(tenant.getId());
        return contracts.stream().map(contract -> {
            List<ContractService> services = contractServiceRepository.findByContractId(contract.getId());
            List<ContractMeterReading> readings = contractMeterReadingRepository.findByContractId(contract.getId());
            return ContractMapper.toDTO(contract, services, readings);
        }).toList();
    }
}
