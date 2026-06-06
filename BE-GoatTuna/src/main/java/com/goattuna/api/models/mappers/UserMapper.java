package com.goattuna.api.models.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import com.goattuna.api.models.dto.UserDTO;
import com.goattuna.api.models.entities.User;

@Mapper(componentModel = "spring")
public interface UserMapper {
    @Mapping(source = "role.name", target = "role")
    UserDTO toDto(User user);

    @Mapping(target = "role", ignore = true)
    User toEntity(UserDTO userDTO);
}
