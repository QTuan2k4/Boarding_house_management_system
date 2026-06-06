export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export interface Account {
  id: string;
  email: string;
  roles: Role[];
}

export interface User {
  id: number;
  username: string;
  fullName: string;
  phone: string;
  email: string;
  identityCard: string;
  status: string;
  avatar?: string;
  role: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface LogoutResponse {
  code: number;
  status: string;
  message: string;
  data: null;
}

export interface RegisterPayload {
  username: string;
  fullName: string;
  phone: string;
  identityCard: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
  user: User;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ForgotPasswordResponse {
  message: string;
}

export interface VerificationCodePayload {
  email: string;
  otp: string;
}

export interface VerificationCodeResponse {
  message: string;
}

export interface ResendCodePayload {
  email: string;
}

export interface ResendCodeResponse {
  message: string;
}

export interface ResetPasswordPayload {
  email: string;
  newPassword: string;
}

export interface ResetPasswordResponse {
  message: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface AuthVerificationProps {
  type: 'register' | 'forgot-password';
  email: string;
  onVerified: () => void;
  onBack: () => void;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  otp: string;
}

export interface RequestChangePasswordOtpResponse {
  code: number;
  status?: string;
  message?: string;
  data?: any;
}

export interface ChangePasswordResponse {
  code: number;
  status?: string;
  message?: string;
  data?: any;
}

export interface RequestOtpPayload {
  currentPassword?: string;
  newPassword?: string;
}
