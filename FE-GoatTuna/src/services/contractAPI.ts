import { axiosClient } from './axiosClient';

export interface MeterReading {
  serviceId: number;
  indicator: number;
}

export interface Contract {
  id: number;
  tenantId: number;
  tenantName: string;
  roomId: number;
  roomNumber: string;
  startDate: string;
  endDate: string;
  deposit: number;
  status: string;
  serviceIds: number[];
  meterReadings: MeterReading[];
}

export interface ContractCreate {
  tenantId: number;
  roomId: number;
  startDate: string;
  endDate: string;
  deposit: number;
  serviceIds?: number[];
  meterReadings?: MeterReading[];
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface ContractFilters {
  keyword?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  direction?: string;
}

export const contractAPI = {
  getContracts: async (filters: ContractFilters) => {
    const response = await axiosClient.get<ApiResponse<PageResponse<Contract>>>('/api/v1/contracts', filters);
    return response.data;
  },

  getMyContracts: async () => {
    const response = await axiosClient.get<ApiResponse<Contract[]>>('/api/v1/contracts/me');
    return response.data;
  },

  getContractById: async (id: number) => {
    const response = await axiosClient.get<ApiResponse<Contract>>(`/api/v1/contracts/${id}`);
    return response.data;
  },

  createContract: async (data: ContractCreate) => {
    const response = await axiosClient.post<ApiResponse<Contract>>('/api/v1/contracts', data);
    return response.data;
  },

  updateContract: async (id: number, data: ContractCreate) => {
    const response = await axiosClient.put<ApiResponse<Contract>>(`/api/v1/contracts/${id}`, data);
    return response.data;
  },

  extendContract: async (id: number, data: Partial<ContractCreate>) => {
    const response = await axiosClient.put<ApiResponse<Contract>>(`/api/v1/contracts/${id}/extend`, data);
    return response.data;
  },

  terminateContract: async (id: number) => {
    const response = await axiosClient.put<ApiResponse<null>>(`/api/v1/contracts/${id}/terminate`, {});
    return response.data;
  }
};
