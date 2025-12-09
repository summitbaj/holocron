import { SWCharacter, SWFilm, SearchResponse, SearchResultItem, TimelineEntry } from './types';
import { extendedCharacters } from './extendedData';
import { timelineData } from './timelineData';

const BASE_URL = 'https://swapi.dev/api';

export const searchArchives = async (query: string): Promise<SearchResultItem[]> => {
    if (!query) return [];

    const lowerQuery = query.toLowerCase();

    // 1. Search Timeline Data (Movies/Series)
    const movieResults: TimelineEntry[] = timelineData.filter(item =>
        item.title.toLowerCase().includes(lowerQuery)
    );

    // 2. Search local extended characters
    const localResults = extendedCharacters.filter(char =>
        char.name.toLowerCase().includes(lowerQuery)
    );

    // 3. SMART SEARCH (Rogue One interception) -> Jyn/Cassian
    // If we already found the movie "Rogue One", we might still want to show the characters too.
    if (lowerQuery.includes('rogue one') || lowerQuery.includes('rogue')) {
        const rogueOneChars = extendedCharacters.filter(c => c.films.some(f => f.includes('rogue-one')));
        rogueOneChars.forEach(char => {
            if (!localResults.find(r => r.name === char.name)) {
                localResults.push(char);
            }
        });
    }

    let apiResults: SWCharacter[] = [];
    try {
        const response = await fetch(`${BASE_URL}/people/?search=${encodeURIComponent(query)}`);
        if (response.ok) {
            const data: SearchResponse = await response.json();
            apiResults = data.results;
        }
    } catch (e) {
        console.warn("API Search failed, using only local data", e);
    }

    // Deduplicate API results against local results
    const uniqueApiResults = apiResults.filter(apiChar =>
        !localResults.some(localChar => localChar.name === apiChar.name)
    );

    // Combine all: Movies first, then characters? Or mixed?
    // Let's put Movies first as they are "High Level" content.
    return [...movieResults, ...localResults, ...uniqueApiResults];
};

export const getFilm = async (url: string): Promise<SWFilm> => {
    // If it's a local URL, we don't fetch. This function assumes SWAPI URLs.
    if (url.startsWith('local:')) {
        return {
            url: url,
            title: "Local Data",
            episode_id: 0,
            opening_crawl: "",
            director: "",
            producer: "",
            release_date: "",
            characters: [],
            planets: [],
            starships: [],
            vehicles: [],
            species: [],
            created: "",
            edited: ""
        };
    }

    // SWAPI is http, but we might need https mixed content handling if deployed. 
    const secureUrl = url.replace('http:', 'https:');
    const response = await fetch(secureUrl);
    if (!response.ok) throw new Error(`Failed to fetch film: ${url}`);
    return response.json();
};

export const fetchPeople = async (page: number = 1, search?: string): Promise<SearchResponse> => {
    // 1. Fetch API Data
    const queryParam = search ? `&search=${encodeURIComponent(search)}` : '';
    const apiPromise = fetch(`${BASE_URL}/people/?page=${page}${queryParam}`).then(res => {
        if (!res.ok) throw new Error('Failed to fetch people');
        return res.json();
    }).catch(() => ({ count: 0, next: null, previous: null, results: [] }));

    // 2. Filter Local Data
    // We only return local data on page 1 to simulate them being "top results" or just part of the initial set.
    // Ideally we would paginate them too, but for < 10 items, page 1 is fine.
    let localResults: SWCharacter[] = [];
    if (page === 1) {
        if (search) {
            const lowerQuery = search.toLowerCase();
            localResults = extendedCharacters.filter(char =>
                char.name.toLowerCase().includes(lowerQuery)
            );
        } else {
            // If no search, maybe we don't show them all? Or do we? 
            // Let's show them all mixed in or at the end of page 1.
            localResults = extendedCharacters;
        }
    }

    const apiData = await apiPromise;

    // 3. Merge
    // We'll put local results at the START so user sees them immediately (User asked for Rey/Mando specifically)
    // Deduplicate if needed (though local names are usually unique from API for now)
    const combinedResults = [...localResults, ...apiData.results];

    // Adjust count?
    const combinedCount = apiData.count + localResults.length;

    return {
        count: combinedCount,
        next: apiData.next,
        previous: apiData.previous,
        results: combinedResults
    };
}

export const getCharacterImageId = (url: string): string | null => {
    if (!url) return null;
    if (url.startsWith('local:')) {
        return url.replace('local:', '');
    }
    const matches = url.match(/\/(\d+)\/?$/);
    return matches ? matches[1] : null;
};

export const getCharacterImageUrl = (id: string): string => {
    // If ID is numeric, it's from SWAPI/Github
    if (/^\d+$/.test(id)) {
        return `https://cdn.jsdelivr.net/gh/tbone849/star-wars-guide@master/build/assets/img/characters/${id}.jpg`;
    }
    // Otherwise it's local (e.g. 'rey', 'din-djarin')
    // We can assume we have these assets locally or point to a placeholder/external source for now.
    // For this demo, let's try to verify if we have assets or use specific external URLs for known extensions.
    const externalMap: Record<string, string> = {
        'din-djarin': 'https://static.wikia.nocookie.net/starwars/images/2/22/Din_Djarin_TPM.jpg', // Placeholder
        'grogu': 'https://static.wikia.nocookie.net/starwars/images/4/43/TheChild-Fathead.png',
        'ahsoka-tano': 'https://static.wikia.nocookie.net/starwars/images/d/d3/Ahsoka_Tano_Mandalorian_profile.png',
        'cassian-andor': 'https://static.wikia.nocookie.net/starwars/images/3/36/CassianAndor-Fathead.png',
        'jyn-erso': 'https://static.wikia.nocookie.net/starwars/images/8/87/JynErso-Fathead.png',
        'rey': 'https://static.wikia.nocookie.net/starwars/images/a/a2/Rey_on_Jakku.png',
        'kylo-ren': 'https://static.wikia.nocookie.net/starwars/images/b/bb/Kylo_Ren_TLJ_headshot.png'
    };

    // Fallback if not in map, though ideally we should have all mapped
    return externalMap[id] || `https://placehold.co/400x600?text=${id}`;
}
