import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import {
  PokemonListResponse,
  Pokemon,
  PokemonCard,
  PokemonSpecies,
  PokemonSearchFilters,
} from '../models/pokemon.model';
import { LoggingService } from './logging.service';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2';
  private readonly http = inject(HttpClient);
  private readonly loggingService = inject(LoggingService);

  /**
   * Busca lista básica de Pokémon com paginação
   */
  getPokemonList(filters: PokemonSearchFilters = {}): Observable<PokemonListResponse> {
    const { limit = 20, offset = 0 } = filters;
    const url = `${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`;

    this.loggingService.debug(`Fetching Pokemon list: limit=${limit}, offset=${offset}`);

    return this.http.get<PokemonListResponse>(url).pipe(
      catchError(error => {
        this.loggingService.error('Error fetching Pokemon list', error);
        throw error;
      })
    );
  }

  /**
   * Busca detalhes completos de um Pokémon
   */
  getPokemonDetails(nameOrId: string | number): Observable<Pokemon> {
    const url = `${this.baseUrl}/pokemon/${nameOrId}`;

    this.loggingService.debug(`Fetching Pokemon details for: ${nameOrId}`);

    return this.http.get<Pokemon>(url).pipe(
      catchError(error => {
        this.loggingService.error(`Error fetching Pokemon details for ${nameOrId}`, error);
        throw error;
      })
    );
  }

  /**
   * Busca informações da espécie do Pokémon (descrição, etc.)
   */
  getPokemonSpecies(nameOrId: string | number): Observable<PokemonSpecies> {
    const url = `${this.baseUrl}/pokemon-species/${nameOrId}`;

    return this.http.get<PokemonSpecies>(url).pipe(
      catchError(error => {
        this.loggingService.error(`Error fetching Pokemon species for ${nameOrId}`, error);
        throw error;
      })
    );
  }

  /**
   * Busca lista de Pokémon com detalhes completos para cards
   */
  getPokemonCards(filters: PokemonSearchFilters = {}): Observable<PokemonCard[]> {
    return this.getPokemonList(filters).pipe(
      switchMap(response => {
        // Faz requisições paralelas para buscar detalhes de cada Pokémon
        const pokemonDetails$ = response.results.map(pokemon =>
          this.getPokemonDetails(pokemon.name).pipe(
            map(details => this.transformToPokemonCard(details)),
            catchError(error => {
              this.loggingService.warn(`Failed to fetch details for ${pokemon.name}`, error);
              return of(null);
            })
          )
        );

        return forkJoin(pokemonDetails$).pipe(
          map(cards => cards.filter(card => card !== null) as PokemonCard[])
        );
      })
    );
  }

  /**
   * Busca Pokémon por nome (busca aproximada)
   */
  searchPokemonByName(name: string): Observable<PokemonCard[]> {
    if (!name.trim()) {
      return this.getPokemonCards({ limit: 20 });
    }

    // Tenta buscar exato primeiro
    return this.getPokemonDetails(name.toLowerCase()).pipe(
      map(pokemon => [this.transformToPokemonCard(pokemon)]),
      catchError(() => {
        // Se não encontrar exato, busca na lista geral e filtra
        return this.getPokemonCards({ limit: 151 }).pipe(
          // Primeira geração
          map(cards =>
            cards.filter(card => card.name.toLowerCase().includes(name.toLowerCase())).slice(0, 20)
          )
        );
      })
    );
  }

  /**
   * Busca Pokémon por tipo
   */
  getPokemonByType(typeName: string): Observable<PokemonCard[]> {
    const url = `${this.baseUrl}/type/${typeName}`;

    return this.http.get<{ pokemon: { pokemon: { url: string } }[] }>(url).pipe(
      switchMap(typeData => {
        const pokemonUrls = typeData.pokemon.slice(0, 20).map(p => p.pokemon.url);
        const pokemonDetails$ = pokemonUrls.map((url: string) => {
          const id = this.extractIdFromUrl(url);
          return this.getPokemonDetails(id).pipe(
            map(details => this.transformToPokemonCard(details)),
            catchError(() => of(null))
          );
        });

        return forkJoin(pokemonDetails$).pipe(
          map(cards => cards.filter(card => card !== null) as PokemonCard[])
        );
      }),
      catchError(error => {
        this.loggingService.error(`Error fetching Pokemon by type ${typeName}`, error);
        return of([]);
      })
    );
  }

  /**
   * Busca descrição do Pokémon em português
   */
  getPokemonDescription(nameOrId: string | number): Observable<string> {
    return this.getPokemonSpecies(nameOrId).pipe(
      map(species => {
        // Busca descrição em português primeiro, depois inglês
        const ptDescription = species.flavor_text_entries.find(
          entry => entry.language.name === 'pt'
        );
        const enDescription = species.flavor_text_entries.find(
          entry => entry.language.name === 'en'
        );

        const description = ptDescription || enDescription;
        return description
          ? description.flavor_text.replace(/\f/g, ' ')
          : 'Descrição não disponível';
      }),
      catchError(() => of('Descrição não disponível'))
    );
  }

  /**
   * Lista todos os tipos de Pokémon disponíveis
   */
  getPokemonTypes(): Observable<string[]> {
    const url = `${this.baseUrl}/type`;

    return this.http.get<{ results: { name: string }[] }>(url).pipe(
      map(response =>
        response.results
          .map(type => type.name)
          .filter(name => name !== 'unknown' && name !== 'shadow')
      ),
      catchError(error => {
        this.loggingService.error('Error fetching Pokemon types', error);
        return of([]);
      })
    );
  }

  /**
   * Transforma dados da API em PokemonCard para uso na UI
   */
  private transformToPokemonCard(pokemon: Pokemon): PokemonCard {
    return {
      id: pokemon.id,
      name: this.formatPokemonName(pokemon.name),
      image:
        pokemon.sprites.other['official-artwork'].front_default ||
        pokemon.sprites.front_default ||
        '/assets/images/pokemon-placeholder.svg',
      types: pokemon.types.map(type => type.type.name),
      height: pokemon.height,
      weight: pokemon.weight,
    };
  }

  /**
   * Formata nome do Pokémon para exibição
   */
  private formatPokemonName(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  /**
   * Extrai ID da URL da PokeAPI
   */
  private extractIdFromUrl(url: string): number {
    const matches = url.match(/\/(\d+)\/$/);
    return matches ? parseInt(matches[1], 10) : 0;
  }

  /**
   * Converte altura de decímetros para metros
   */
  formatHeight(height: number): string {
    return (height / 10).toFixed(1) + ' m';
  }

  /**
   * Converte peso de hectogramas para quilos
   */
  formatWeight(weight: number): string {
    return (weight / 10).toFixed(1) + ' kg';
  }
}
