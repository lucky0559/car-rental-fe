import axios from 'axios';
import api from '@/lib/axios';
import {
  LoginRequest, LoginResponse, RegisterRequest,
  ForgotPasswordRequest, ResetPasswordRequest,
  VerifyEmailRequest, RefreshTokenResponse,
} from '@/types/auth';

export async function login(body: LoginRequest): Promise<LoginResponse> {
  const { data } = await api.post('/auth/login', body);
  return data.data;
}

export async function register(body: RegisterRequest): Promise<void> {
  await api.post('/auth/register', body);
}

export async function verifyEmail(body: VerifyEmailRequest): Promise<void> {
  await api.post('/auth/verify-email', body);
}

export async function forgotPassword(body: ForgotPasswordRequest): Promise<void> {
  await api.post('/auth/forgot-password', body);
}

export async function resetPassword(body: ResetPasswordRequest): Promise<void> {
  await api.post('/auth/reset-password', body);
}

export async function refreshToken(token: string): Promise<RefreshTokenResponse> {
  const { data } = await axios.post(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh-token`,
    { refreshToken: token }
  );
  return data.data;
}
