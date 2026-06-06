import { axiosClient } from './axiosClient';
import { PageResponse, ApiResponse } from './contractAPI';

export interface User {
  id: number;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  identityCard: string;
  status: string;
  avatar?: string;
  role: {
    id: number;
    name: string;
  };
}

export interface UserFilters {
  keyword?: string;
  status?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  direction?: string;
}

export interface UserCreate {
  username: string;
  fullName: string;
  phone: string;
  email?: string;
  identityCard?: string;
}

export interface UserUpdate {
  fullName: string;
  phone: string;
  email?: string;
  identityCard?: string;
  status?: string;
}

export const userAPI = {
  getTenants: async (filters: UserFilters) => {
    const response = await axiosClient.get<ApiResponse<PageResponse<User>>>('/api/v1/users/tenants', filters);
    return response.data;
  },

  createUser: async (data: UserCreate) => {
    const response = await axiosClient.post<ApiResponse<User>>('/api/v1/users', data);
    return response.data;
  },

  updateUser: async (id: number, data: UserUpdate) => {
    const response = await axiosClient.put<ApiResponse<User>>(`/api/v1/users/${id}`, data);
    return response.data;
  },

  deleteUser: async (id: number) => {
    const response = await axiosClient.delete<ApiResponse<null>>(`/api/v1/users/${id}`);
    return response.data;
  },

  getProfile: async () => {
    const response = await axiosClient.get<ApiResponse<User>>('/api/v1/users/profile');
    return response.data;
  },

  updateProfile: async (data: { fullName: string; phone: string; identityCard?: string; avatar?: string }) => {
    const response = await axiosClient.put<ApiResponse<User>>('/api/v1/users/profile', data);
    return response.data;
  },

  updateEmail: async (email: string) => {
    const response = await axiosClient.put<ApiResponse<User>>('/api/v1/users/profile/email', { email });
    return response.data;
  },

  uploadAvatar: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axiosClient.post<ApiResponse<string>>('/api/v1/users/profile/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
