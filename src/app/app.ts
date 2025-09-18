import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs/operators';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, MainLayoutComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-template');
  private readonly router = inject(Router);

  // Páginas que não devem usar layout (login, register)
  private readonly noLayoutRoutes = ['/login', '/register'];

  // Observable para verificar se deve mostrar layout
  showLayout$ = this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    map((event: NavigationEnd) => !this.noLayoutRoutes.some(route => event.url.startsWith(route))),
    startWith(!this.noLayoutRoutes.some(route => this.router.url.startsWith(route)))
  );
}
