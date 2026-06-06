package com.goattuna.api.services.implement;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.models.dto.RoomDTO;
import com.goattuna.api.models.entities.Room;
import com.goattuna.api.models.mappers.RoomMapper;
import com.goattuna.api.repositories.ContractRepository;
import com.goattuna.api.repositories.RoomRepository;
import com.goattuna.api.services.IRoomService;

@Service
@RequiredArgsConstructor
public class RoomServiceImpl implements IRoomService {

    private final RoomRepository roomRepository;
    private final RoomMapper roomMapper;
    private final ContractRepository contractRepository;

    @Override
    public Page<RoomDTO> getRooms(String keyword, String status, int page, int size, String sortBy, String direction) {
        Sort.Direction sortDirection = direction.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
        PageRequest pageable = PageRequest.of(page, size, Sort.by(sortDirection, sortBy));
        
        boolean hasKeyword = keyword != null && !keyword.trim().isEmpty();
        boolean hasStatus = status != null && !status.trim().isEmpty();
        
        Page<Room> rooms;
        if (hasKeyword && hasStatus) {
            rooms = roomRepository.findByRoomNumberContainingIgnoreCaseAndStatus(keyword, status, pageable);
        } else if (hasKeyword) {
            rooms = roomRepository.findByRoomNumberContainingIgnoreCase(keyword, pageable);
        } else if (hasStatus) {
            rooms = roomRepository.findByStatus(status, pageable);
        } else {
            rooms = roomRepository.findAll(pageable);
        }
        
        return rooms.map(roomMapper::toDto);
    }

    @Override
    public RoomDTO getRoomById(Long id) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND));
        return roomMapper.toDto(room);
    }

    @Override
    @Transactional
    public RoomDTO createRoom(RoomDTO roomDTO) {
        if (roomRepository.existsByRoomNumber(roomDTO.getRoomNumber())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS);
        }
        Room room = roomMapper.toEntity(roomDTO);
        if (room.getStatus() == null) {
            room.setStatus("AVAILABLE");
        }
        room = roomRepository.save(room);
        return roomMapper.toDto(room);
    }

    @Override
    @Transactional
    public RoomDTO updateRoom(Long id, RoomDTO roomDTO) {
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND));

        if (!room.getRoomNumber().equals(roomDTO.getRoomNumber()) && 
            roomRepository.existsByRoomNumber(roomDTO.getRoomNumber())) {
            throw new AppException(ErrorCode.RESOURCE_ALREADY_EXISTS);
        }

        if (roomDTO.getStatus() != null && !roomDTO.getStatus().equals(room.getStatus())) {
            if (contractRepository.existsActiveContractByRoomId(id)) {
                throw new AppException(ErrorCode.ROOM_STATUS_CANNOT_CHANGE);
            }
        }

        roomMapper.updateEntityFromDto(roomDTO, room);
        room = roomRepository.save(room);
        return roomMapper.toDto(room);
    }

    @Override
    @Transactional
    public void deleteRoom(Long id) {
        if (!roomRepository.existsById(id)) {
            throw new AppException(ErrorCode.RESOURCE_NOT_FOUND);
        }
        roomRepository.deleteById(id);
    }
}
