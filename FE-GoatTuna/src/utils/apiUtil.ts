import { ErrorResponse, PasswordValidationResult } from '@/types/api';
import axios from 'axios';

export const PASSWORD_CONFIG = {
  MIN_LENGTH: 8,
  REGEX: {
    LETTER_AND_NUMBER: /(?=.*[A-Za-z])(?=.*\d)/,
    UPPER_AND_LOWER: /(?=.*[a-z])(?=.*[A-Z])/,
    NO_VIETNAMESE_SPECIAL: /^[A-Za-z0-9]+$/,
  },
};

export const validatePassword = (password: string): PasswordValidationResult => {
  return {
    hasMinLength: password.length >= PASSWORD_CONFIG.MIN_LENGTH,
    hasLetterAndNumber: PASSWORD_CONFIG.REGEX.LETTER_AND_NUMBER.test(password),
    hasUpperAndLower: PASSWORD_CONFIG.REGEX.UPPER_AND_LOWER.test(password),
    noVietnameseAndSpecial: PASSWORD_CONFIG.REGEX.NO_VIETNAMESE_SPECIAL.test(password),
  };
};

export const getApiError = (error: unknown): ErrorResponse | null => {
  if (axios.isAxiosError(error)) {
    return (error.response?.data as ErrorResponse) || null;
  }
  return null;
};
