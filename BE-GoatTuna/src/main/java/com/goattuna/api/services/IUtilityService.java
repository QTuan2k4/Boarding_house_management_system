package com.goattuna.api.services;

import com.goattuna.api.models.dto.UtilityServiceDTO;
import org.springframework.data.domain.Page;

public interface IUtilityService {
    Page<UtilityServiceDTO> getServices(String keyword, int page, int size, String sortBy, String direction);
    UtilityServiceDTO getServiceById(Long id);
    UtilityServiceDTO createService(UtilityServiceDTO utilityServiceDTO);
    UtilityServiceDTO updateService(Long id, UtilityServiceDTO utilityServiceDTO);
    void deleteService(Long id);
}
