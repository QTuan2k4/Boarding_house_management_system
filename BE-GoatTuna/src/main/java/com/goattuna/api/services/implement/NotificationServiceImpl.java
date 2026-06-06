package com.goattuna.api.services.implement;

import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.models.dto.NotificationDTO;
import com.goattuna.api.models.dto.SendNotificationRequest;
import com.goattuna.api.models.entities.Notification;
import com.goattuna.api.models.entities.User;
import com.goattuna.api.repositories.NotificationRepository;
import com.goattuna.api.repositories.UserRepository;
import com.goattuna.api.services.EmailService;
import com.goattuna.api.services.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User"));
    }

    @Override
    public Page<NotificationDTO> getMyNotifications(Pageable pageable) {
        User user = getCurrentUser();
        Page<Notification> notifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId(), pageable);
        
        return notifications.map(this::mapToDTO);
    }

    @Override
    public long countMyUnreadNotifications() {
        User user = getCurrentUser();
        return notificationRepository.countByUserIdAndIsReadFalse(user.getId());
    }

    @Override
    public void markAsRead(Long id) {
        User user = getCurrentUser();
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
                
        if (notification.getUser() != null && !notification.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized");
        }
        
        notification.setIsRead(true);
        notificationRepository.save(notification);
    }

    @Override
    public void markAllAsRead() {
        User user = getCurrentUser();
        List<Notification> notifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId(), Pageable.unpaged()).getContent();
        
        notifications.forEach(n -> {
            if (!n.getIsRead()) {
                n.setIsRead(true);
                notificationRepository.save(n);
            }
        });
    }

    @Override
    public void sendNotification(SendNotificationRequest request) {
        if (request.getUserId() != null) {
            // Send to specific user
            User user = userRepository.findById(request.getUserId())
                    .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User"));
            createAndSaveNotification(user, request.getTitle(), request.getContent(), request.getType());
        } else {
            // Broadcast to all active users
            List<User> allUsers = userRepository.findAll(); // Optimization: find by active status
            for (User user : allUsers) {
                createAndSaveNotification(user, request.getTitle(), request.getContent(), request.getType());
            }
        }
    }

    @Override
    public void sendSystemNotification(Long userId, String title, String content, String type) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AppException(ErrorCode.RESOURCE_NOT_FOUND, "User"));
        createAndSaveNotification(user, title, content, type);
    }

    private void createAndSaveNotification(User user, String title, String content, String type) {
        String finalType = type != null ? type : "GENERAL";
        Notification notification = Notification.builder()
                .user(user)
                .title(title)
                .content(content)
                .type(finalType)
                .isRead(false)
                .build();
        notificationRepository.save(notification);

        // Send Email for BILLING type
        if ("BILLING".equalsIgnoreCase(finalType) && user.getEmail() != null) {
            String emailBody = "<h3>" + title + "</h3><p>" + content + "</p><br/><p>Trân trọng,<br/>Ban Quản Lý</p>";
            // Run in background to avoid blocking
            new Thread(() -> {
                emailService.sendEmail(user.getEmail(), "GoatTuna - " + title, emailBody);
            }).start();
        }
    }

    private NotificationDTO mapToDTO(Notification entity) {
        return NotificationDTO.builder()
                .id(entity.getId())
                .createdAt(entity.getCreatedAt())
                .title(entity.getTitle())
                .content(entity.getContent())
                .type(entity.getType())
                .isRead(entity.getIsRead())
                .build();
    }
}
