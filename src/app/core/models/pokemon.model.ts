// Interfaces para a PokeAPI
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonBasic[];
}

export interface PokemonBasic {
  name: string;
  url: string;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: PokemonSprites;
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  species: {
    name: string;
    url: string;
  };
}

export interface PokemonSprites {
  front_default: string | null;
  front_shiny: string | null;
  back_default: string | null;
  back_shiny: string | null;
  other: {
    'official-artwork': {
      front_default: string | null;
    };
    home: {
      front_default: string | null;
      front_shiny: string | null;
    };
  };
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonSpecies {
  id: number;
  name: string;
  color: {
    name: string;
    url: string;
  };
  flavor_text_entries: FlavorTextEntry[];
  generation: {
    name: string;
    url: string;
  };
}

export interface FlavorTextEntry {
  flavor_text: string;
  language: {
    name: string;
    url: string;
  };
  version: {
    name: string;
    url: string;
  };
}

// Interface para uso interno da aplicação
export interface PokemonCard {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
}

// Enum para tipos de Pokémon
export enum PokemonTypeColor {
  normal = '#A8A878',
  fire = '#F08030',
  water = '#6890F0',
  electric = '#F8D030',
  grass = '#78C850',
  ice = '#98D8D8',
  fighting = '#C03028',
  poison = '#A040A0',
  ground = '#E0C068',
  flying = '#A890F0',
  psychic = '#F85888',
  bug = '#A8B820',
  rock = '#B8A038',
  ghost = '#705898',
  dragon = '#7038F8',
  dark = '#705848',
  steel = '#B8B8D0',
  fairy = '#EE99AC',
}

export interface PokemonSearchFilters {
  name?: string;
  type?: string;
  limit?: number;
  offset?: number;
}
