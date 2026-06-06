package com.goattuna.api.models.mappers;

import com.goattuna.api.models.dto.UtilityServiceDTO;
import com.goattuna.api.models.entities.UtilityService;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface UtilityServiceMapper {

    UtilityServiceDTO toDto(UtilityService utilityService);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    UtilityService toEntity(UtilityServiceDTO utilityServiceDTO);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntityFromDto(UtilityServiceDTO utilityServiceDTO, @MappingTarget UtilityService utilityService);
}
