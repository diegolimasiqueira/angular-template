import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { trigger, style, transition, animate } from '@angular/animations';
import { AuthService } from '../../../core/services/auth.service';
import { TEST_CREDENTIALS } from '../../../core/models/auth.model';
import { LoadingComponent } from '../../../shared/components/loading/loading.component';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, LoadingComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' })),
      ]),
    ]),
  ],
})
export class Login implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  // Form e states
  loginForm!: FormGroup;
  showPassword = signal(false);
  showTestCredentials = signal(false);

  // Computed para facilitar o template
  readonly isLoading = this.authService.isLoading;
  readonly authError = this.authService.authError;
  readonly testUsers = TEST_CREDENTIALS.validUsers;

  ngOnInit(): void {
    // Redirecionar se já estiver autenticado
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.initializeForm();
  }

  /**
   * Inicializa o formulário com validações
   */
  private initializeForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(3)]],
      rememberMe: [false],
    });
  }

  /**
   * Realiza o login
   */
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    this.authService.login({ email, password }).subscribe({
      next: () => {
        // Redirecionar para dashboard após login bem-sucedido
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        // Erro já tratado no AuthService
        this.loginForm.patchValue({ password: '' }); // Limpar senha em caso de erro
      },
    });
  }

  /**
   * Preenche o formulário com credenciais de teste
   */
  fillTestCredentials(email: string): void {
    // Encontrar a senha correta para o email
    const testUser = this.testUsers.find(user => user.email === email);
    const password = testUser ? testUser.password : 'cityslicka';

    this.loginForm.patchValue({
      email: email,
      password: password,
    });
    this.showTestCredentials.set(false);
  }

  /**
   * Alterna visibilidade da senha
   */
  togglePasswordVisibility(): void {
    this.showPassword.update(show => !show);
  }

  /**
   * Alterna visibilidade das credenciais de teste
   */
  toggleTestCredentials(): void {
    this.showTestCredentials.update(show => !show);
  }

  /**
   * Limpa erro de autenticação
   */
  clearError(): void {
    this.authService.clearError();
  }

  /**
   * Verifica se um campo específico tem erro
   */
  hasFieldError(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  /**
   * Obtém mensagem de erro para um campo
   */
  getFieldError(fieldName: string): string {
    const field = this.loginForm.get(fieldName);

    if (!field || !field.errors || !field.touched) {
      return '';
    }

    const errors = field.errors;

    if (errors['required']) {
      return `${this.getFieldLabel(fieldName)} é obrigatório`;
    }

    if (errors['email']) {
      return 'Email deve ter formato válido';
    }

    if (errors['minlength']) {
      const minLength = errors['minlength'].requiredLength;
      return `Senha deve ter pelo menos ${minLength} caracteres`;
    }

    return 'Campo inválido';
  }

  /**
   * Obtém label amigável para o campo
   */
  private getFieldLabel(fieldName: string): string {
    const labels: Record<string, string> = {
      email: 'Email',
      password: 'Senha',
    };
    return labels[fieldName] || fieldName;
  }

  /**
   * Marca todos os campos como tocados para mostrar validações
   */
  private markFormGroupTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      this.loginForm.get(key)?.markAsTouched();
    });
  }

  /**
   * Navegar para registro (se implementado)
   */
  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}
