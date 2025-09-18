import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { RegisterRequest } from '../models/auth.model';

// Mock users database - simula uma base de dados real
const MOCK_USERS = [
  {
    id: 1,
    email: 'eve.holt@reqres.in',
    password: 'cityslicka',
    first_name: 'Eve',
    last_name: 'Holt',
    avatar: 'https://reqres.in/img/faces/4-image.jpg',
  },
  {
    id: 2,
    email: 'janet.weaver@reqres.in',
    password: 'password123',
    first_name: 'Janet',
    last_name: 'Weaver',
    avatar: 'https://reqres.in/img/faces/2-image.jpg',
  },
  {
    id: 3,
    email: 'emma.wong@reqres.in',
    password: 'demo123',
    first_name: 'Emma',
    last_name: 'Wong',
    avatar: 'https://reqres.in/img/faces/3-image.jpg',
  },
  {
    id: 4,
    email: 'admin@demo.com',
    password: 'admin123',
    first_name: 'Admin',
    last_name: 'User',
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=667eea&color=fff',
  },
];

export interface MockLoginRequest {
  email: string;
  password: string;
}

export interface MockLoginResponse {
  token: string;
}

export interface MockUserResponse {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

@Injectable({
  providedIn: 'root',
})
export class MockAuthService {
  /**
   * Simula login com verificação real de credenciais
   */
  login(credentials: MockLoginRequest): Observable<MockLoginResponse> {
    const user = MOCK_USERS.find(
      u =>
        u.email.toLowerCase() === credentials.email.toLowerCase() &&
        u.password === credentials.password
    );

    if (user) {
      const token = this.generateToken(user);
      return of({ token }).pipe(delay(800)); // Simula latência de rede
    } else {
      return throwError(() => ({
        status: 401,
        error: { error: 'Invalid credentials' },
      })).pipe(delay(500));
    }
  }

  /**
   * Simula registro de novo usuário
   */
  register(userData: RegisterRequest): Observable<{ token: string; id: number }> {
    // Verificar se email já existe
    const existingUser = MOCK_USERS.find(
      u => u.email.toLowerCase() === userData.email.toLowerCase()
    );

    if (existingUser) {
      return throwError(() => ({
        status: 400,
        error: { error: 'Email already exists' },
      })).pipe(delay(500));
    }

    // Simular criação de novo usuário
    const newUser = {
      id: MOCK_USERS.length + 1,
      email: userData.email,
      password: userData.password,
      first_name: userData.first_name || 'New',
      last_name: userData.last_name || 'User',
      avatar: `https://ui-avatars.com/api/?name=${userData.first_name}+${userData.last_name}&background=667eea&color=fff`,
    };

    // Adicionar à "base de dados"
    MOCK_USERS.push(newUser);

    const token = this.generateToken(newUser);
    return of({ token, id: newUser.id }).pipe(delay(1000));
  }

  /**
   * Simula busca de dados do usuário
   */
  getUserData(email: string): Observable<MockUserResponse> {
    const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (user) {
      return of({
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        avatar: user.avatar,
      }).pipe(delay(300));
    } else {
      return throwError(() => ({
        status: 404,
        error: { error: 'User not found' },
      })).pipe(delay(300));
    }
  }

  /**
   * Lista usuários disponíveis (para demonstração)
   */
  getAvailableUsers(): Observable<MockUserResponse[]> {
    const publicUsers = MOCK_USERS.map(user => ({
      id: user.id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      avatar: user.avatar,
    }));

    return of(publicUsers).pipe(delay(200));
  }

  /**
   * Gera token JWT simulado
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private generateToken(user: any): string {
    const header = btoa(JSON.stringify({ typ: 'JWT', alg: 'HS256' }));
    const payload = btoa(
      JSON.stringify({
        sub: user.id,
        email: user.email,
        name: `${user.first_name} ${user.last_name}`,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 24 * 60 * 60, // 24 horas
      })
    );
    const signature = btoa(`mock-signature-${user.id}`);

    return `${header}.${payload}.${signature}`;
  }

  /**
   * Valida token simulado
   */
  validateToken(token: string): boolean {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return false;

      const payload = JSON.parse(atob(parts[1]));
      const now = Math.floor(Date.now() / 1000);

      return payload.exp > now;
    } catch {
      return false;
    }
  }

  /**
   * Obtém dados do usuário do token
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getUserFromToken(token: string): any {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;

      return JSON.parse(atob(parts[1]));
    } catch {
      return null;
    }
  }

  /**
   * Retorna credenciais de teste disponíveis
   */
  getTestCredentials() {
    return MOCK_USERS.map(user => ({
      email: user.email,
      password: user.password,
      name: `${user.first_name} ${user.last_name}`,
    }));
  }
}
