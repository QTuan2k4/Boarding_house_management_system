import { axiosClient } from './axiosClient';

export interface InvoiceDetail {
  id: number;
  serviceId: number;
  serviceName: string;
  unit: string;
  unitPrice: number;
  oldIndicator: number | null;
  newIndicator: number | null;
  quantity: number;
  totalPrice: number;
}

export interface Invoice {
  id: number;
  contractId: number;
  roomId: number;
  roomNumber: string;
  tenantId: number;
  tenantName: string;
  invoiceDate: string;
  totalAmount: number;
  status: string;
  paymentMethod: string;
  paymentDate: string | null;
  invoiceDetails: InvoiceDetail[];
}

export interface ServiceReading {
  serviceId: number;
  newIndicator: number;
}

export interface InvoiceCreate {
  contractId: number;
  invoiceDate: string;
  serviceReadings: ServiceReading[];
  excludedServiceIds?: number[];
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

export const invoiceAPI = {
  getInvoices: async (keyword?: string, page = 0, size = 10) => {
    const response = await axiosClient.get<ApiResponse<PageResponse<Invoice>>>('/api/v1/invoices', {
      keyword, page, size
    });
    return response.data;
  },

  getInvoiceById: async (id: number) => {
    const response = await axiosClient.get<ApiResponse<Invoice>>(`/api/v1/invoices/${id}`);
    return response.data;
  },

  createInvoice: async (data: InvoiceCreate) => {
    const response = await axiosClient.post<ApiResponse<Invoice>>('/api/v1/invoices', data);
    return response.data;
  },

  updateInvoice: async (id: number, data: InvoiceCreate) => {
    const response = await axiosClient.put<ApiResponse<Invoice>>(`/api/v1/invoices/${id}`, data);
    return response.data;
  },

  deleteInvoice: async (id: number) => {
    const response = await axiosClient.delete<ApiResponse<null>>(`/api/v1/invoices/${id}`);
    return response.data;
  },

  payInvoice: async (id: number, paymentMethod = 'CASH') => {
    const response = await axiosClient.put<ApiResponse<null>>(`/api/v1/invoices/${id}/pay`, null, {
      params: { paymentMethod }
    });
    return response.data;
  },

  importExcel: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axiosClient.post<ApiResponse<null>>('/api/v1/invoices/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  getMyInvoices: async () => {
    const response = await axiosClient.get<ApiResponse<Invoice[]>>('/api/v1/user/invoices');
    return response.data;
  }
};
