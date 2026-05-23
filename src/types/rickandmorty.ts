export interface RickMortyOrigin {
  name: string;
  url: string;
}

export interface RickMortyLocation {
  name: string;
  url: string;
}

export type CharacterStatus = "Alive" | "Dead" | "unknown";
export type CharacterGender = "Female" | "Male" | "Genderless" | "unknown";

export interface RickMortyCharacter {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: CharacterGender;
  origin: RickMortyOrigin;
  location: RickMortyLocation;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface RickMortyApiInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface RickMortyApiResponse {
  info: RickMortyApiInfo;
  results: RickMortyCharacter[];
}

export interface CharacterSearchParams {
  name?: string;
  status?: string;
  species?: string;
  type?: string;
  gender?: string;
  page?: number;
}
