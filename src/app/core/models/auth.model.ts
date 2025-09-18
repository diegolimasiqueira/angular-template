// Interfaces para autenticação usando sistema robusto interno
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
}

export interface RegisterResponse {
  id: number;
  token: string;
  createdAt: string;
}

export interface AuthUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
  token: string;
}

export interface UserProfile {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

// Estados de autenticação
export interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

// Credenciais de teste para sistema de autenticação
export const TEST_CREDENTIALS = {
  validUsers: [
    {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka',
      name: 'Eve Holt',
    },
    {
      email: 'janet.weaver@reqres.in',
      password: 'password123',
      name: 'Janet Weaver',
    },
    {
      email: 'emma.wong@reqres.in',
      password: 'demo123',
      name: 'Emma Wong',
    },
    {
      email: 'admin@demo.com',
      password: 'admin123',
      name: 'Admin User',
    },
  ],
  adminEmail: 'admin@demo.com',
};

// Tipos para formulários
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

// Resposta de erro da API
export interface ApiError {
  error: string;
  message?: string;
  statusCode?: number;
}
