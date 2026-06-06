import { axiosClient } from './axiosClient';
import { ApiResponse, PageResponse } from './invoiceAPI';

export interface Notification {
  id: number;
  createdAt: string;
  title: string;
  content: string;
  type: string;
  isRead: boolean;
}

export interface SendNotificationRequest {
  title: string;
  content: string;
  type: string;
  userId?: number | null;
}

export const notificationAPI = {
  getMyNotifications: async (page = 0, size = 20) => {
    const response = await axiosClient.get<ApiResponse<PageResponse<Notification>>>('/api/v1/notifications', { page, size });
    return response.data;
  },

  getUnreadCount: async () => {
    const response = await axiosClient.get<ApiResponse<number>>('/api/v1/notifications/unread-count');
    return response.data;
  },

  markAsRead: async (id: number) => {
    await axiosClient.put(`/api/v1/notifications/${id}/read`, {});
  },

  markAllAsRead: async () => {
    await axiosClient.put('/api/v1/notifications/read-all', {});
  },

  sendNotification: async (request: SendNotificationRequest) => {
    await axiosClient.post('/api/v1/notifications/send', request);
  }
};
