package com.goattuna.api.models.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import com.goattuna.api.models.dto.RoomDTO;
import com.goattuna.api.models.entities.Room;

import java.util.List;

@Mapper(componentModel = "spring")
public interface RoomMapper {
    RoomDTO toDto(Room entity);

    Room toEntity(RoomDTO dto);

    List<RoomDTO> toDtoList(List<Room> entities);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntityFromDto(RoomDTO dto, @MappingTarget Room entity);
}
