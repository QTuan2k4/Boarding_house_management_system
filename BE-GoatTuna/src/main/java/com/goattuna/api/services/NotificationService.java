package com.goattuna.api.services;

import com.goattuna.api.models.dto.NotificationDTO;
import com.goattuna.api.models.dto.SendNotificationRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface NotificationService {
    Page<NotificationDTO> getMyNotifications(Pageable pageable);
    
    long countMyUnreadNotifications();
    
    void markAsRead(Long id);
    
    void markAllAsRead();

    // Admin sends manual notification
    void sendNotification(SendNotificationRequest request);
    
    // System automated notifications
    void sendSystemNotification(Long userId, String title, String content, String type);
}
