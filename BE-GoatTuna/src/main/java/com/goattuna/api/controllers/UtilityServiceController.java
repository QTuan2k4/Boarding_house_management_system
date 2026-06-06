package com.goattuna.api.controllers;

import com.goattuna.api.models.dto.UtilityServiceDTO;
import com.goattuna.api.services.IUtilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/services")
@RequiredArgsConstructor
public class UtilityServiceController {

    private final IUtilityService utilityService;

    @GetMapping
    public ResponseEntity<Page<UtilityServiceDTO>> getServices(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {
        return ResponseEntity.ok(utilityService.getServices(keyword, page, size, sortBy, direction));
    }

    @GetMapping("/{id}")
    public ResponseEntity<UtilityServiceDTO> getServiceById(@PathVariable Long id) {
        return ResponseEntity.ok(utilityService.getServiceById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UtilityServiceDTO> createService(@RequestBody UtilityServiceDTO utilityServiceDTO) {
        return new ResponseEntity<>(utilityService.createService(utilityServiceDTO), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UtilityServiceDTO> updateService(
            @PathVariable Long id, 
            @RequestBody UtilityServiceDTO utilityServiceDTO) {
        return ResponseEntity.ok(utilityService.updateService(id, utilityServiceDTO));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteService(@PathVariable Long id) {
        utilityService.deleteService(id);
        return ResponseEntity.noContent().build();
    }
}
