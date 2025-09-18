import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayoutComponent {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  // Computed signals para reatividade
  readonly isAuthenticated = this.authService.isAuthenticated;
  readonly currentUser = this.authService.currentUser;

  /**
   * Navega para home ao clicar no logo
   */
  goToHome(): void {
    this.router.navigate(['/home']);
  }

  /**
   * Realiza logout
   */
  logout(): void {
    this.authService.logout();
  }

  /**
   * Navega para dashboard
   */
  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  /**
   * Navega para Pokédex
   */
  goToPokemon(): void {
    this.router.navigate(['/pokemon']);
  }

  /**
   * Navega para login
   */
  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  /**
   * Obtém iniciais do usuário
   */
  getUserInitials(): string {
    const user = this.currentUser();
    if (!user) return 'U';
    return `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`;
  }

  /**
   * Obtém nome completo do usuário
   */
  getUserName(): string {
    const user = this.currentUser();
    if (!user) return 'Usuário';
    return `${user.first_name} ${user.last_name}`;
  }

  /**
   * Manipula erro de carregamento de imagem
   */
  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    const fallback = target.nextElementSibling as HTMLElement;

    if (target && fallback) {
      target.style.display = 'none';
      fallback.style.display = 'flex';
    }
  }
}
