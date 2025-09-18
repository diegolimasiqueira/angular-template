import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject, throwError, of } from 'rxjs';
import { map, catchError, tap, switchMap } from 'rxjs/operators';
import {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  AuthUser,
  UserProfile,
  AuthState,
  TEST_CREDENTIALS,
} from '../models/auth.model';
import { StorageService } from './storage.service';
import { LoggingService } from './logging.service';
import { MockAuthService } from './mock-auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly storageService = inject(StorageService);
  private readonly loggingService = inject(LoggingService);
  private readonly mockAuthService = inject(MockAuthService);

  // API URLs - usando mock interno devido a mudanças na ReqRes API
  private readonly apiUrl = 'https://reqres.in/api';
  private readonly useMockAuth = true; // Usar sistema interno devido à mudança da ReqRes API

  // State management com Signals
  private authState = signal<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
    loading: false,
    error: null,
  });

  // Computed signals para reatividade
  readonly isAuthenticated = computed(() => this.authState().isAuthenticated);
  readonly currentUser = computed(() => this.authState().user);
  readonly isLoading = computed(() => this.authState().loading);
  readonly authError = computed(() => this.authState().error);

  // Subject para mudanças de autenticação (compatibilidade com interceptors)
  private authSubject = new BehaviorSubject<AuthUser | null>(null);
  public readonly authUser$ = this.authSubject.asObservable();

  constructor() {
    this.initializeAuth();
  }

  /**
   * Inicializa o estado de autenticação a partir do storage
   */
  private initializeAuth(): void {
    const token = this.storageService.getItem<string>('authToken');
    const userData = this.storageService.getItem<AuthUser>('currentUser');

    if (token && userData) {
      this.updateAuthState({
        isAuthenticated: true,
        user: userData,
        token: token,
        loading: false,
        error: null,
      });
      this.authSubject.next(userData);
      this.loggingService.info('User authenticated from storage');
    }
  }

  /**
   * Realiza login usando sistema interno ou API externa
   */
  login(credentials: LoginRequest): Observable<AuthUser> {
    this.updateAuthState({ ...this.authState(), loading: true, error: null });

    if (this.useMockAuth) {
      return this.loginWithMock(credentials);
    } else {
      return this.loginWithApi(credentials);
    }
  }

  /**
   * Login usando sistema mock interno
   */
  private loginWithMock(credentials: LoginRequest): Observable<AuthUser> {
    return this.mockAuthService.login(credentials).pipe(
      switchMap(response => {
        return this.mockAuthService.getUserData(credentials.email).pipe(
          map(userProfile => ({
            ...userProfile,
            token: response.token,
          }))
        );
      }),
      tap(authUser => {
        this.handleSuccessfulLogin(authUser);
        this.loggingService.info(`User ${authUser.email} logged in successfully (Mock Auth)`);
      }),
      catchError(error => {
        return this.handleLoginError(error, 'Mock Auth');
      })
    );
  }

  /**
   * Login usando API externa (ReqRes)
   */
  private loginWithApi(credentials: LoginRequest): Observable<AuthUser> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      switchMap(response => {
        return this.getUserProfile(credentials.email).pipe(
          map(userProfile => ({
            ...userProfile,
            token: response.token,
          }))
        );
      }),
      tap(authUser => {
        this.handleSuccessfulLogin(authUser);
        this.loggingService.info(`User ${authUser.email} logged in successfully (External API)`);
      }),
      catchError(() => {
        // Se falhar com API externa, tentar com mock
        this.loggingService.warn('External API failed, switching to Mock Auth');
        return this.loginWithMock(credentials);
      })
    );
  }

  /**
   * Manipula login bem-sucedido
   */
  private handleSuccessfulLogin(authUser: AuthUser): void {
    // Salvar no storage
    this.storageService.setItem('authToken', authUser.token);
    this.storageService.setItem('currentUser', authUser);

    // Atualizar estado
    this.updateAuthState({
      isAuthenticated: true,
      user: authUser,
      token: authUser.token,
      loading: false,
      error: null,
    });

    this.authSubject.next(authUser);
  }

  /**
   * Manipula erro de login
   */
  private handleLoginError(error: unknown, source: string): Observable<never> {
    this.loggingService.error(`Login failed (${source})`, error as Error);
    console.error(`Erro completo (${source}):`, error);

    const errorMessage = this.getErrorMessage(error);

    this.updateAuthState({
      ...this.authState(),
      loading: false,
      error: errorMessage,
    });

    return throwError(() => new Error(errorMessage));
  }

  /**
   * Busca perfil do usuário da ReqRes API
   */
  private getUserProfile(email: string): Observable<UserProfile> {
    // ReqRes tem usuários predefinidos, vamos buscar um que corresponda ao email
    return this.http.get<{ data: UserProfile[] }>(`${this.apiUrl}/users?page=1`).pipe(
      map(response => {
        // Procurar usuário correspondente ou usar o primeiro como fallback
        const user = response.data.find(u => u.email === email) || response.data[0];

        if (!user) {
          throw new Error('Usuário não encontrado');
        }

        return {
          id: user.id,
          email: email, // Usar o email fornecido
          first_name: user.first_name,
          last_name: user.last_name,
          avatar: user.avatar,
        };
      }),
      catchError(() => {
        // Fallback: criar perfil básico se a busca falhar
        return of({
          id: 1,
          email: email,
          first_name: 'Usuário',
          last_name: 'Demo',
          avatar: 'https://via.placeholder.com/150/0066cc/ffffff?text=User',
        });
      })
    );
  }

  /**
   * Registra novo usuário
   */
  register(userData: RegisterRequest): Observable<AuthUser> {
    this.updateAuthState({ ...this.authState(), loading: true, error: null });

    return this.http.post<RegisterResponse>(`${this.apiUrl}/register`, userData).pipe(
      switchMap(response => {
        // Após registro, buscar dados completos do usuário
        return this.getUserProfile(userData.email).pipe(
          map(userProfile => ({
            ...userProfile,
            token: response.token,
          }))
        );
      }),
      tap(authUser => {
        // Salvar no storage
        this.storageService.setItem('authToken', authUser.token);
        this.storageService.setItem('currentUser', authUser);

        // Atualizar estado
        this.updateAuthState({
          isAuthenticated: true,
          user: authUser,
          token: authUser.token,
          loading: false,
          error: null,
        });

        this.authSubject.next(authUser);
        this.loggingService.info(`User ${authUser.email} registered successfully`);
      }),
      catchError(error => {
        this.loggingService.error('Registration failed', error);
        const errorMessage = this.getErrorMessage(error);

        this.updateAuthState({
          ...this.authState(),
          loading: false,
          error: errorMessage,
        });

        return throwError(() => new Error(errorMessage));
      })
    );
  }

  /**
   * Realiza logout
   */
  logout(): void {
    // Limpar storage
    this.storageService.removeItem('authToken');
    this.storageService.removeItem('currentUser');

    // Resetar estado
    this.updateAuthState({
      isAuthenticated: false,
      user: null,
      token: null,
      loading: false,
      error: null,
    });

    this.authSubject.next(null);
    this.loggingService.info('User logged out');

    // Redirecionar para login
    this.router.navigate(['/login']);
  }

  /**
   * Verifica se o usuário está autenticado
   */
  checkAuthStatus(): boolean {
    const token = this.storageService.getItem<string>('authToken');
    const isAuth = !!token && this.isAuthenticated();

    if (!isAuth && this.isAuthenticated()) {
      // Token removido externamente, fazer logout
      this.logout();
    }

    return isAuth;
  }

  /**
   * Obtém token atual
   */
  getCurrentToken(): string | null {
    return this.authState().token;
  }

  /**
   * Limpa erros de autenticação
   */
  clearError(): void {
    this.updateAuthState({
      ...this.authState(),
      error: null,
    });
  }

  /**
   * Obtém credenciais de teste para demonstração
   */
  getTestCredentials(): typeof TEST_CREDENTIALS.validUsers {
    if (this.useMockAuth) {
      return this.mockAuthService.getTestCredentials();
    }
    return TEST_CREDENTIALS.validUsers;
  }

  /**
   * Verifica se o usuário tem papel de admin
   */
  isAdmin(): boolean {
    const user = this.currentUser();
    return user?.email === 'admin@demo.com' || user?.email === TEST_CREDENTIALS.adminEmail;
  }

  /**
   * Atualiza estado de autenticação
   */
  private updateAuthState(newState: AuthState): void {
    this.authState.set(newState);
  }

  /**
   * Extrai mensagem de erro da resposta da API
   */
  private getErrorMessage(error: unknown): string {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const err = error as any;

    if (err?.error?.error) {
      return err.error.error;
    }

    if (err?.message) {
      return err.message;
    }

    switch (err?.status) {
      case 400:
        return 'Dados inválidos. Verifique email e senha.';
      case 401:
        return 'Email ou senha incorretos.';
      case 404:
        return 'Usuário não encontrado.';
      case 500:
        return 'Erro no servidor. Tente novamente.';
      default:
        return 'Erro de conexão. Verifique sua internet.';
    }
  }

  /**
   * Simula delay para melhor UX (opcional)
   */
  private simulateDelay<T>(observable: Observable<T>, delay = 1000): Observable<T> {
    return new Observable(subscriber => {
      const timeout = setTimeout(() => {
        observable.subscribe(subscriber);
      }, delay);

      return () => clearTimeout(timeout);
    });
  }
}
