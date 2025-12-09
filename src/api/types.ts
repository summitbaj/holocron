export interface SWCharacter {
    name: string;
    height: string;
    mass: string;
    hair_color: string;
    skin_color: string;
    eye_color: string;
    birth_year: string;
    gender: string;
    homeworld: string;
    films: string[];
    species: string[];
    vehicles: string[];
    starships: string[];
    created: string;
    edited: string;
    url: string;
}

export interface SWFilm {
    title: string;
    episode_id: number;
    opening_crawl: string;
    director: string;
    producer: string;
    release_date: string;
    characters: string[];
    planets: string[];
    starships: string[];
    vehicles: string[];
    species: string[];
    created: string;
    edited: string;
    url: string;
}

// Moved from timelineData.ts to avoid circular deps if needed
export interface TimelineEntry {
    id: string;
    title: string;
    year: number; // ABY (positive) or BBY (negative)
    yearLabel: string;
    type: 'movie' | 'series';
    description: string;
    era: 'Dawn of the Jedi' | 'Old Republic' | 'High Republic' | 'Fall of the Jedi' | 'Reign of the Empire' | 'Age of Rebellion' | 'New Republic' | 'Rise of the First Order' | 'New Jedi Order';
    posterUrl?: string;
    keyEvents?: { year: string; description: string }[];
}

export type SearchResultItem = SWCharacter | TimelineEntry;

export interface SearchResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: SWCharacter[];
}
