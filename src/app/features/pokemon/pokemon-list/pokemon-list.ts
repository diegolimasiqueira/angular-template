import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PokemonService } from '../../../core/services/pokemon.service';
import { PokemonCard as IPokemonCard } from '../../../core/models/pokemon.model';
import { PokemonCard } from '../pokemon-card/pokemon-card';
import { LoadingComponent } from '../../../shared/components/loading/loading.component';
import { LoggingService } from '../../../core/services/logging.service';

@Component({
  selector: 'app-pokemon-list',
  imports: [CommonModule, FormsModule, RouterModule, PokemonCard, LoadingComponent],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss',
})
export class PokemonList implements OnInit {
  // Signals para reatividade
  pokemonList = signal<IPokemonCard[]>([]);
  loading = signal(false);
  searchTerm = signal('');
  selectedType = signal('');
  currentPage = signal(0);
  pokemonTypes = signal<string[]>([]);
  errorMessage = signal('');

  // Computed para pokémon filtrados
  filteredPokemon = computed(() => {
    let pokemon = this.pokemonList();
    const search = this.searchTerm().toLowerCase();
    const type = this.selectedType();

    if (search) {
      pokemon = pokemon.filter(
        p => p.name.toLowerCase().includes(search) || p.id.toString().includes(search)
      );
    }

    if (type) {
      pokemon = pokemon.filter(p => p.types.includes(type));
    }

    return pokemon;
  });

  // Configuração de paginação
  readonly itemsPerPage = 20;
  readonly maxPokemon = 151; // Primeira geração

  private readonly pokemonService = inject(PokemonService);
  private readonly loggingService = inject(LoggingService);

  ngOnInit(): void {
    this.loadPokemonTypes();
    this.loadPokemon();
  }

  /**
   * Carrega lista inicial de Pokémon
   */
  private loadPokemon(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    const offset = this.currentPage() * this.itemsPerPage;

    this.pokemonService
      .getPokemonCards({
        limit: this.itemsPerPage,
        offset: offset,
      })
      .subscribe({
        next: pokemon => {
          if (this.currentPage() === 0) {
            this.pokemonList.set(pokemon);
          } else {
            this.pokemonList.update(current => [...current, ...pokemon]);
          }
          this.loading.set(false);
        },
        error: error => {
          this.loggingService.error('Error loading Pokemon', error);
          this.errorMessage.set('Erro ao carregar Pokémon. Tente novamente.');
          this.loading.set(false);
        },
      });
  }

  /**
   * Carrega tipos disponíveis de Pokémon
   */
  private loadPokemonTypes(): void {
    this.pokemonService.getPokemonTypes().subscribe({
      next: types => {
        this.pokemonTypes.set(types);
      },
      error: error => {
        this.loggingService.error('Error loading Pokemon types', error);
      },
    });
  }

  /**
   * Busca Pokémon por nome
   */
  onSearch(): void {
    const search = this.searchTerm().trim();

    if (!search) {
      this.resetSearch();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.pokemonService.searchPokemonByName(search).subscribe({
      next: pokemon => {
        this.pokemonList.set(pokemon);
        this.loading.set(false);

        if (pokemon.length === 0) {
          this.errorMessage.set('Nenhum Pokémon encontrado.');
        }
      },
      error: error => {
        this.loggingService.error('Error searching Pokemon', error);
        this.errorMessage.set('Erro na busca. Verifique o nome e tente novamente.');
        this.loading.set(false);
      },
    });
  }

  /**
   * Filtra por tipo de Pokémon
   */
  onTypeFilter(): void {
    const type = this.selectedType();

    if (!type) {
      this.resetSearch();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.pokemonService.getPokemonByType(type).subscribe({
      next: pokemon => {
        this.pokemonList.set(pokemon);
        this.loading.set(false);
      },
      error: error => {
        this.loggingService.error('Error filtering Pokemon by type', error);
        this.errorMessage.set('Erro ao filtrar por tipo.');
        this.loading.set(false);
      },
    });
  }

  /**
   * Carrega mais Pokémon (paginação)
   */
  loadMore(): void {
    const nextPage = this.currentPage() + 1;
    const totalLoaded = nextPage * this.itemsPerPage;

    if (totalLoaded >= this.maxPokemon) {
      return;
    }

    this.currentPage.set(nextPage);
    this.loadPokemon();
  }

  /**
   * Reset busca e filtros
   */
  resetSearch(): void {
    this.searchTerm.set('');
    this.selectedType.set('');
    this.currentPage.set(0);
    this.errorMessage.set('');
    this.loadPokemon();
  }

  /**
   * Atualiza termo de busca
   */
  updateSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  /**
   * Atualiza tipo selecionado
   */
  updateSelectedType(type: string): void {
    this.selectedType.set(type);
    this.onTypeFilter();
  }

  /**
   * Verifica se pode carregar mais Pokémon
   */
  canLoadMore(): boolean {
    const totalLoaded = (this.currentPage() + 1) * this.itemsPerPage;
    return (
      totalLoaded < this.maxPokemon && !this.searchTerm() && !this.selectedType() && !this.loading()
    );
  }

  /**
   * Track function para otimização da lista
   */
  trackPokemon(index: number, pokemon: IPokemonCard): number {
    return pokemon.id;
  }
}
