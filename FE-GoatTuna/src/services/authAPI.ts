import {
  ApiResponse,
  ForgotPasswordPayload,
  ForgotPasswordResponse,
  LoginPayload,
  LoginResponse,
  LogoutResponse,
  RefreshTokenResponse,
  RegisterPayload,
  RegisterResponse,
  ResendCodePayload,
  ResendCodeResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
  VerificationCodePayload,
  VerificationCodeResponse,
} from '@/index';
import { RequestChangePasswordOtpResponse, ChangePasswordResponse } from '@/types/auth';
import { axiosClient } from './axiosClient';

export const authAPI = {
  login: (payload: LoginPayload) =>
    axiosClient.post<ApiResponse<LoginResponse>>('/auth/login', payload),
  logout: (refreshToken: string) =>
    axiosClient.post<ApiResponse<LogoutResponse>>(
      '/auth/logout',
      {},
      {
        headers: {
          'Refresh-Token': refreshToken,
        },
      }
    ),

  refreshToken: (refreshToken: string) =>
    axiosClient.post<ApiResponse<RefreshTokenResponse>>(
      '/auth/refresh-token',
      {},
      {
        headers: {
          'Refresh-Token': refreshToken,
        },
      }
    ),
  register: (payload: RegisterPayload) =>
    axiosClient.post<ApiResponse<RegisterResponse>>('/auth/register', payload),
  verifyRegistration: (payload: VerificationCodePayload) =>
    axiosClient.post<ApiResponse<VerificationCodeResponse>>('/auth/verify-registration', payload),
  forgotPassword: (payload: ForgotPasswordPayload) =>
    axiosClient.post<ApiResponse<ForgotPasswordResponse>>('/auth/forgot-password', payload),
  verifyCode: (payload: VerificationCodePayload) =>
    axiosClient.post<ApiResponse<VerificationCodeResponse>>('/auth/verify-otp', payload),
  resendCode: (payload: ResendCodePayload) =>
    axiosClient.post<ApiResponse<ResendCodeResponse>>('/auth/resend-otp', payload),
  resetPassword: (payload: ResetPasswordPayload) =>
    axiosClient.post<ApiResponse<ResetPasswordResponse>>('/auth/reset-password', payload),

  requestChangePasswordOtp: (payload: { currentPassword: string }) =>
    axiosClient.post<ApiResponse<RequestChangePasswordOtpResponse>>(
      '/accounts/change-password/request-otp',
      payload
    ),
  changePassword: (data: any) =>
    axiosClient.patch<ApiResponse<ChangePasswordResponse>>('/accounts/change-password', data),
};
