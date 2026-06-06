import { axiosClient } from './axiosClient';
import { ApiResponse } from './invoiceAPI';

export interface PaymentResponse {
  paymentUrl: string;
}

export const paymentAPI = {
  createVNPayPayment: async (invoiceId: number) => {
    const response = await axiosClient.get<ApiResponse<PaymentResponse>>(`/api/v1/payments/vnpay/create/${invoiceId}`);
    return response.data;
  },

  handleVNPayCallback: async (queryString: string) => {
    const response = await axiosClient.get<ApiResponse<number>>(`/api/v1/payments/vnpay/callback${queryString}`);
    return response.data;
  }
};
