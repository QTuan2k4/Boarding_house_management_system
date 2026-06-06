package com.goattuna.api.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;
import com.goattuna.api.models.entities.Room;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long>, JpaSpecificationExecutor<Room> {
    
    Page<Room> findByRoomNumberContainingIgnoreCase(String roomNumber, Pageable pageable);
    
    Page<Room> findByRoomNumberContainingIgnoreCaseAndStatus(String roomNumber, String status, Pageable pageable);
    
    Page<Room> findByStatus(String status, Pageable pageable);

    boolean existsByRoomNumber(String roomNumber);

    long countByStatus(String status);
}
