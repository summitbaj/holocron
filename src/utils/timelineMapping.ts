

export const mapFilmToTimeline = (episodeId: number | string): string | null => {
    // If it's a local ID string (e.g. "local:mandalorian"), we might pass it directly if we map it upstream, 
    // OR we pass the "url" if we treat local films differently.

    if (typeof episodeId === 'string' && episodeId.startsWith('local:')) {
        // Extract the ID part: "local:mandalorian" -> "mandalorian"
        return episodeId.replace('local:', '');
    }

    // Standard SWAPI episode_ids
    switch (episodeId) {
        case 1: return 'ep1';
        case 2: return 'ep2';
        case 3: return 'ep3';
        case 4: return 'ep4';
        case 5: return 'ep5';
        case 6: return 'ep6';
        case 7: return 'ep7';
        case 8: return 'ep8';
        case 9: return 'ep9';
        default: return null;
    }
};
