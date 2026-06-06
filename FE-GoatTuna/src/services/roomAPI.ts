import { axiosClient } from './axiosClient';

export interface Room {
  id: number;
  roomNumber: string;
  price: number;
  area: number;
  status: string;
  description: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface RoomFilters {
  keyword?: string;
  status?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  direction?: string;
}

// In real app, ApiResponse is wrapper from backend
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export const roomAPI = {
  getRooms: async (filters: RoomFilters) => {
    // Assuming backend auto-wraps using GlobalResponseAdvice
    const response = await axiosClient.get<ApiResponse<PageResponse<Room>>>('/api/v1/rooms', filters);
    // Depending on auto-wrapper it might return the data directly or wrapped. Let's assume standard axiosClient returns response.data
    // Wait, axiosClient.get returns response.data which is ApiResponse<T>
    return response.data; // PageResponse<Room>
  },

  getRoomById: async (id: number) => {
    const response = await axiosClient.get<ApiResponse<Room>>(`/api/v1/rooms/${id}`);
    return response.data;
  },

  createRoom: async (data: Partial<Room>) => {
    const response = await axiosClient.post<ApiResponse<Room>>('/api/v1/rooms', data);
    return response.data;
  },

  updateRoom: async (id: number, data: Partial<Room>) => {
    const response = await axiosClient.put<ApiResponse<Room>>(`/api/v1/rooms/${id}`, data);
    return response.data;
  },

  deleteRoom: async (id: number) => {
    const response = await axiosClient.delete<ApiResponse<null>>(`/api/v1/rooms/${id}`);
    return response.data;
  },
};
