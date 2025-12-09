import { create } from 'zustand';
import { SWCharacter, SWFilm } from '../api/types';
import { getFilm } from '../api/swapi';

interface StoreState {
    // Cache for films
    filmCache: Record<string, SWFilm>;
    // Selected character details
    selectedCharacter: SWCharacter | null;
    // Loading state
    isLoading: boolean;
    error: string | null;

    // Actions
    setFilmCache: (url: string, film: SWFilm) => void;
    setSelectedCharacter: (char: SWCharacter | null) => void;
    fetchFilmsForCharacter: (character: SWCharacter) => Promise<void>;
}

export const useStore = create<StoreState>((set, get) => ({
    filmCache: {},
    selectedCharacter: null,
    isLoading: false,
    error: null,

    setFilmCache: (url, film) =>
        set((state) => ({ filmCache: { ...state.filmCache, [url]: film } })),

    setSelectedCharacter: (char) => set({ selectedCharacter: char, error: null }),

    fetchFilmsForCharacter: async (character: SWCharacter) => {
        set({ isLoading: true, error: null });
        const { filmCache, setFilmCache } = get();

        try {
            // Filter out films we already have
            const urlsToFetch = character.films.filter(url => !filmCache[url]);

            if (urlsToFetch.length > 0) {
                const promises = urlsToFetch.map(url => getFilm(url));
                const films = await Promise.all(promises);

                // Update cache with new films
                films.forEach((film) => {
                    // We can key by URL or ID. SWAPI urls are consistent.
                    setFilmCache(film.url, film);
                });
            }
        } catch (err) {
            console.error(err);
            set({ error: 'Failed to load character timeline details.' });
        } finally {
            set({ isLoading: false });
        }
    },
}));
