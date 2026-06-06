package com.goattuna.api.models.mappers;

import com.goattuna.api.models.dto.ContractDTO;
import com.goattuna.api.models.entities.Contract;
import com.goattuna.api.models.entities.ContractMeterReading;
import com.goattuna.api.models.entities.ContractService;

import java.util.List;
import java.util.stream.Collectors;

public class ContractMapper {
    public static ContractDTO toDTO(Contract contract, List<ContractService> services, List<ContractMeterReading> readings) {
        if (contract == null) return null;

        List<Long> serviceIds = services == null ? null : services.stream()
                .map(cs -> cs.getUtilityService().getId())
                .collect(Collectors.toList());

        List<ContractDTO.MeterReadingDTO> readingDTOs = readings == null ? null : readings.stream()
                .map(r -> ContractDTO.MeterReadingDTO.builder()
                        .serviceId(r.getUtilityService().getId())
                        .indicator(r.getIndicator())
                        .build())
                .collect(Collectors.toList());

        return ContractDTO.builder()
                .id(contract.getId())
                .tenantId(contract.getTenant() != null ? contract.getTenant().getId() : null)
                .tenantName(contract.getTenant() != null ? contract.getTenant().getFullName() : null)
                .roomId(contract.getRoom() != null ? contract.getRoom().getId() : null)
                .roomNumber(contract.getRoom() != null ? contract.getRoom().getRoomNumber() : null)
                .startDate(contract.getStartDate())
                .endDate(contract.getEndDate())
                .deposit(contract.getDeposit())
                .status(contract.getStatus())
                .serviceIds(serviceIds)
                .meterReadings(readingDTOs)
                .build();
    }
}
