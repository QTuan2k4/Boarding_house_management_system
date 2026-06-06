package com.goattuna.api.services.implement;

import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.models.dto.UtilityServiceDTO;
import com.goattuna.api.models.entities.UtilityService;
import com.goattuna.api.models.mappers.UtilityServiceMapper;
import com.goattuna.api.repositories.UtilityServiceRepository;
import com.goattuna.api.services.IUtilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UtilityServiceImpl implements IUtilityService {

    private final UtilityServiceRepository utilityServiceRepository;
    private final UtilityServiceMapper utilityServiceMapper;

    @Override
    public Page<UtilityServiceDTO> getServices(String keyword, int page, int size, String sortBy, String direction) {
        Sort.Direction sortDirection = direction.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
        PageRequest pageable = PageRequest.of(page, size, Sort.by(sortDirection, sortBy));

        Page<UtilityService> services;
        if (keyword != null && !keyword.trim().isEmpty()) {
            services = utilityServiceRepository.findByNameContainingIgnoreCase(keyword, pageable);
        } else {
            services = utilityServiceRepository.findAll(pageable);
        }

        return services.map(utilityServiceMapper::toDto);
    }

    @Override
    public UtilityServiceDTO getServiceById(Long id) {
        UtilityService service = utilityServiceRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND));
        return utilityServiceMapper.toDto(service);
    }

    @Override
    @Transactional
    public UtilityServiceDTO createService(UtilityServiceDTO utilityServiceDTO) {
        if (utilityServiceRepository.existsByName(utilityServiceDTO.getName())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS);
        }
        UtilityService service = utilityServiceMapper.toEntity(utilityServiceDTO);
        service = utilityServiceRepository.save(service);
        return utilityServiceMapper.toDto(service);
    }

    @Override
    @Transactional
    public UtilityServiceDTO updateService(Long id, UtilityServiceDTO utilityServiceDTO) {
        UtilityService service = utilityServiceRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND));

        if (!service.getName().equals(utilityServiceDTO.getName()) && 
            utilityServiceRepository.existsByName(utilityServiceDTO.getName())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS);
        }

        utilityServiceMapper.updateEntityFromDto(utilityServiceDTO, service);
        service = utilityServiceRepository.save(service);
        return utilityServiceMapper.toDto(service);
    }

    @Override
    @Transactional
    public void deleteService(Long id) {
        if (!utilityServiceRepository.existsById(id)) {
            throw new AppException(ErrorCode.RESOURCE_NOT_FOUND);
        }
        utilityServiceRepository.deleteById(id);
    }
}
