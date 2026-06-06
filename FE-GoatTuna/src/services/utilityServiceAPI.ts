import { axiosClient } from './axiosClient';

export interface UtilityService {
  id: number;
  name: string;
  unitPrice: number;
  unit: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface UtilityServiceFilters {
  keyword?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  direction?: string;
}

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export const utilityServiceAPI = {
  getServices: async (filters: UtilityServiceFilters) => {
    const response = await axiosClient.get<ApiResponse<PageResponse<UtilityService>>>('/api/v1/services', filters);
    return response.data;
  },

  getServiceById: async (id: number) => {
    const response = await axiosClient.get<ApiResponse<UtilityService>>(`/api/v1/services/${id}`);
    return response.data;
  },

  createService: async (data: Partial<UtilityService>) => {
    const response = await axiosClient.post<ApiResponse<UtilityService>>('/api/v1/services', data);
    return response.data;
  },

  updateService: async (id: number, data: Partial<UtilityService>) => {
    const response = await axiosClient.put<ApiResponse<UtilityService>>(`/api/v1/services/${id}`, data);
    return response.data;
  },

  deleteService: async (id: number) => {
    const response = await axiosClient.delete<ApiResponse<null>>(`/api/v1/services/${id}`);
    return response.data;
  },
};
