import React, { useMemo } from 'react';
import { SWCharacter, SWFilm } from '../../api/types';
import { timelineData } from '../../api/timelineData';
import { mapFilmToTimeline } from '../../utils/timelineMapping';
import TimelineEventCard from './TimelineEventCard';

interface CharacterTimelineProps {
    character: SWCharacter;
    films: SWFilm[];
}

const CharacterTimeline: React.FC<CharacterTimelineProps> = ({ character, films }) => {
    // Merge SWAPI films with our Timeline Metadata
    const timelineEvents = useMemo(() => {
        // 1. Process "real" films from SWAPI (passed via `films` prop)
        const realEvents = films.map(film => {
            const timelineId = mapFilmToTimeline(film.episode_id);
            if (!timelineId) return null;
            return timelineData.find(e => e.id === timelineId);
        }).filter(e => e !== null && e !== undefined) as typeof timelineData;

        // 2. Process "local" films directly from character.films strings
        // Since `films` prop only contains the fetched SWFilm objects, 
        // we need to look at `character.films` for any "local:*" strings that weren't fetched.
        const localEvents = character.films
            .filter(f => f.startsWith('local:'))
            .map(f => {
                const timelineId = mapFilmToTimeline(f); // logic we added handles local: prefix
                if (!timelineId) return null;
                return timelineData.find(e => e.id === timelineId);
            }).filter(e => e !== null && e !== undefined) as typeof timelineData;

        const allEvents = [...realEvents, ...localEvents];

        // Deduplicate events just in case
        const uniqueEvents = Array.from(new Set(allEvents.map(e => e.id)))
            .map(id => allEvents.find(e => e.id === id)!);

        // Sort by chronological year
        return uniqueEvents.sort((a, b) => a.year - b.year);
    }, [films, character.films]);

    if (timelineEvents.length === 0) {
        return <div className="text-center text-gray-500 py-10">No chronological data available for these appearances.</div>;
    }

    return (
        <div className="relative py-10">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-holo-blue to-transparent opacity-30 transform -translate-x-1/2"></div>

            <div className="flex flex-col">
                {timelineEvents.map((event, index) => (
                    <TimelineEventCard
                        key={event.id}
                        event={event}
                        index={index}
                        isAlternate={index % 2 === 0}
                    />
                ))}
            </div>
        </div>
    );
};

export default CharacterTimeline;
