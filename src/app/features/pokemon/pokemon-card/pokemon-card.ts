import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PokemonCard as IPokemonCard, PokemonTypeColor } from '../../../core/models/pokemon.model';

@Component({
  selector: 'app-pokemon-card',
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.scss',
})
export class PokemonCard {
  @Input({ required: true }) pokemon!: IPokemonCard;
  @Input() showDetails = true;

  /**
   * Retorna a cor correspondente ao tipo do Pokémon
   */
  getTypeColor(type: string): string {
    return PokemonTypeColor[type as keyof typeof PokemonTypeColor] || '#68A090';
  }

  /**
   * Formata o ID do Pokémon com zeros à esquerda
   */
  formatId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
  }
}
