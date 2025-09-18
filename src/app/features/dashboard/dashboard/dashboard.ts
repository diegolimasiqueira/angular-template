import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AuthUser } from '../../../core/models/auth.model';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private readonly authService = inject(AuthService);

  // Computed signals do AuthService
  readonly currentUser = this.authService.currentUser;
  readonly isAdmin = () => this.authService.isAdmin();

  ngOnInit(): void {
    // Dashboard inicializado - dados do usuário carregados automaticamente via AuthService
    console.log('Dashboard initialized for user:', this.currentUser()?.email);
  }

  /**
   * Realiza logout
   */
  onLogout(): void {
    this.authService.logout();
  }

  /**
   * Formatar nome completo do usuário
   */
  getFullName(user: AuthUser | null): string {
    if (!user) return 'Usuário';
    return `${user.first_name} ${user.last_name}`;
  }

  /**
   * Obter iniciais do nome para avatar
   */
  getInitials(user: AuthUser | null): string {
    if (!user) return 'U';
    return `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`;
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
