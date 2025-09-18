import { Component, OnInit, OnDestroy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { PokemonService } from '../../../core/services/pokemon.service';
import { Pokemon, PokemonTypeColor } from '../../../core/models/pokemon.model';
import { LoadingComponent } from '../../../shared/components/loading/loading.component';
import { LoggingService } from '../../../core/services/logging.service';

@Component({
  selector: 'app-pokemon-details',
  imports: [CommonModule, RouterModule, LoadingComponent],
  templateUrl: './pokemon-details.html',
  styleUrl: './pokemon-details.scss',
})
export class PokemonDetails implements OnInit, OnDestroy {
  pokemon = signal<Pokemon | null>(null);
  description = signal('');
  loading = signal(false);
  error = signal('');

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly pokemonService = inject(PokemonService);
  private readonly loggingService = inject(LoggingService);

  // Subject para controlar a destruição de observables
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    // Observar mudanças nos parâmetros da rota
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadPokemonDetails(id);
      } else {
        this.router.navigate(['/pokemon']);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Carrega detalhes completos do Pokémon
   */
  private loadPokemonDetails(id: string): void {
    this.loading.set(true);
    this.error.set('');

    this.pokemonService.getPokemonDetails(id).subscribe({
      next: pokemon => {
        this.pokemon.set(pokemon);
        this.loadDescription(pokemon.id);
        this.loading.set(false);
      },
      error: error => {
        this.loggingService.error('Error loading Pokemon details', error);
        this.error.set('Pokémon não encontrado');
        this.loading.set(false);
      },
    });
  }

  /**
   * Carrega descrição do Pokémon
   */
  private loadDescription(id: number): void {
    this.pokemonService.getPokemonDescription(id).subscribe({
      next: description => {
        this.description.set(description);
      },
      error: error => {
        this.loggingService.error('Error loading Pokemon description', error);
        this.description.set('Descrição não disponível');
      },
    });
  }

  /**
   * Retorna a cor do tipo do Pokémon
   */
  getTypeColor(type: string): string {
    return PokemonTypeColor[type as keyof typeof PokemonTypeColor] || '#68A090';
  }

  /**
   * Formata o ID do Pokémon
   */
  formatId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
  }

  /**
   * Formata altura em metros
   */
  formatHeight(height: number): string {
    return (height / 10).toFixed(1) + ' m';
  }

  /**
   * Formata peso em quilos
   */
  formatWeight(weight: number): string {
    return (weight / 10).toFixed(1) + ' kg';
  }

  /**
   * Retorna a melhor imagem disponível
   */
  getBestImage(pokemon: Pokemon): string {
    return (
      pokemon.sprites.other['official-artwork'].front_default ||
      pokemon.sprites.other.home.front_default ||
      pokemon.sprites.front_default ||
      '/assets/images/pokemon-placeholder.svg'
    );
  }

  /**
   * Navega para o Pokémon anterior
   */
  goToPrevious(): void {
    const current = this.pokemon();
    if (current && current.id > 1) {
      this.router.navigate(['/pokemon', current.id - 1]);
    }
  }

  /**
   * Navega para o próximo Pokémon
   */
  goToNext(): void {
    const current = this.pokemon();
    if (current && current.id < 151) {
      // Primeira geração
      this.router.navigate(['/pokemon', current.id + 1]);
    }
  }

  /**
   * Volta para a lista
   */
  goBack(): void {
    this.router.navigate(['/pokemon']);
  }

  /**
   * Verifica se pode navegar para anterior
   */
  canGoPrevious(): boolean {
    const current = this.pokemon();
    return current ? current.id > 1 : false;
  }

  /**
   * Verifica se pode navegar para próximo
   */
  canGoNext(): boolean {
    const current = this.pokemon();
    return current ? current.id < 151 : false;
  }

  /**
   * Traduz nomes das estatísticas para português
   */
  getStatName(statName: string): string {
    const translations: Record<string, string> = {
      hp: 'HP',
      attack: 'Ataque',
      defense: 'Defesa',
      'special-attack': 'At. Especial',
      'special-defense': 'Def. Especial',
      speed: 'Velocidade',
    };
    return translations[statName] || statName;
  }

  /**
   * Retorna cor baseada no valor da estatística
   */
  getStatColor(value: number): string {
    if (value >= 100) return '#4CAF50'; // Verde
    if (value >= 80) return '#8BC34A'; // Verde claro
    if (value >= 60) return '#FFC107'; // Amarelo
    if (value >= 40) return '#FF9800'; // Laranja
    return '#F44336'; // Vermelho
  }
}
