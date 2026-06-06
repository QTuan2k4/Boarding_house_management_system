export interface ApiResponse<T> {
  code: string;
  status: number;
  message: string;
  data: T;
}

interface BaseErrorResponse {
  timestamp: string;
  path: string;
  code: number;
  status: string;
}

interface FieldError {
  [field: string]: string;
}
export interface GenericErrorResponse extends BaseErrorResponse {
  message: string;
}

export interface ValidationErrorResponse extends BaseErrorResponse {
  message: FieldError;
}

export type ErrorResponse = GenericErrorResponse | ValidationErrorResponse;

export enum Status {
  RESOURCE_NOT_FOUND = 'RESOURCE_NOT_FOUND',
  CREATED = 'CREATED',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INVALID_CURRENT_PASSWORD = 'INVALID_CURRENT_PASSWORD',
  INVALID_OTP = 'INVALID_OTP',
  PASSWORD_MISMATCH = 'PASSWORD_MISMATCH',
  PASSWORD_SAME_AS_OLD = 'PASSWORD_SAME_AS_OLD',
  UNAUTHENTICATED = 'UNAUTHENTICATED',
}

export interface PasswordValidationResult {
  hasMinLength: boolean;
  hasLetterAndNumber: boolean;
  hasUpperAndLower: boolean;
  noVietnameseAndSpecial: boolean;
}
