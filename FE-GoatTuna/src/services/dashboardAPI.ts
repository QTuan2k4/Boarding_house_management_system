import { axiosClient } from './axiosClient';
import { ApiResponse } from './invoiceAPI';

export interface DashboardStats {
  monthlyRevenue: number;
  revenueGrowth: number;
  totalRooms: number;
  occupiedRooms: number;
  occupancyRate: number;
  activeTenants: number;
  unpaidInvoices: number;
}

export interface RevenueTrend {
  month: string;
  revenue: number;
}

export interface ExpiringContract {
  contractId: number;
  tenantName: string;
  roomNumber: string;
  endDate: string;
  daysRemaining: number;
}

export interface DashboardResponse {
  stats: DashboardStats;
  revenueTrend: RevenueTrend[];
  expiringContracts: ExpiringContract[];
}

export const dashboardAPI = {
  getDashboardData: async () => {
    const response = await axiosClient.get<ApiResponse<DashboardResponse>>('/api/v1/dashboard');
    return response.data;
  }
};
