import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ArrowLeft, Calendar, Film } from 'lucide-react';
import { motion } from 'framer-motion';
import { timelineData } from '../api/timelineData';
import { getFilm, getCharacterImageId, getCharacterImageUrl } from '../api/swapi';
import { SWFilm } from '../api/types';

// Helper to map SWAPI Film ID to local Timeline Data ID
const getTimelineIdFromFilmUrl = (url: string): string | null => {
    const output = url.match(/\/(\d+)\/?$/);
    if (!output) return null;
    const filmId = output[1];

    const mapping: Record<string, string> = {
        '1': 'ep4', // A New Hope
        '2': 'ep5', // Empire Strikes Back
        '3': 'ep6', // Return of the Jedi
        '4': 'ep1', // Phantom Menace
        '5': 'ep2', // Attack of the Clones
        '6': 'ep3', // Revenge of the Sith
        '7': 'ep7', // Force Awakens
    };

    // Handle local IDs directly
    if (url.startsWith('local:')) {
        const localId = url.replace('local:', '');
        // Map local film keys to timelineData keys if they differ, or return as is if they match
        // Our timelineData uses 'ep7', 'ep8', 'ep9', 'rogue-one', 'mandalorian' etc.
        // extendedData uses 'local:ep7', 'local:mandalorian' etc.
        // So stripping 'local:' is sufficient!
        return localId;
    }

    return mapping[filmId] || null;
};

const CharacterPage: React.FC = () => {
    const { name } = useParams<{ name: string }>();
    const navigate = useNavigate();
    const { selectedCharacter } = useStore();
    const [films, setFilms] = useState<SWFilm[]>([]);
    const [loadingFilms, setLoadingFilms] = useState(false);

    // Derived Timeline Events
    const [characterTimeline, setCharacterTimeline] = useState<{ year: string, description: string, movieTitle: string }[]>([]);

    useEffect(() => {
        if (!selectedCharacter && name) {
            // Ideally should fetch character by name if not in store (refresh case)
            // For now, assuming store has it or we redirect
            navigate('/characters');
        }

        const loadFilms = async () => {
            if (selectedCharacter && selectedCharacter.films) {
                setLoadingFilms(true);
                try {
                    const filmPromises = selectedCharacter.films.map(url => getFilm(url));
                    const filmData = await Promise.all(filmPromises);
                    setFilms(filmData);

                    // Build Timeline
                    const events: { year: string, description: string, movieTitle: string }[] = [];

                    // 1. Birth
                    if (selectedCharacter.birth_year && selectedCharacter.birth_year !== 'unknown') {
                        events.push({
                            year: selectedCharacter.birth_year,
                            description: `Birth of ${selectedCharacter.name}`,
                            movieTitle: 'Life Event'
                        });
                    }

                    // 2. Movie Events
                    selectedCharacter.films.forEach(url => {
                        const localId = getTimelineIdFromFilmUrl(url);
                        if (localId) {
                            const movie = timelineData.find(m => m.id === localId);
                            if (movie && movie.keyEvents) {
                                movie.keyEvents.forEach(e => {
                                    events.push({
                                        year: e.year,
                                        description: e.description,
                                        movieTitle: movie.title
                                    });
                                });
                            }
                        }
                    });

                    // Sort chronologically (Rough sort by BBY/ABY parsing could be complex, doing string compare for now or simple Era logic)
                    // Let's just group them by movie release or custom sort. 
                    // Actually, the timelineData is chronological. If we map events based on the order of movies in timelineData, we get chronological order!

                    const sortedEvents = events.sort((a, b) => {
                        // Simple BBY/ABY parser helper
                        const parseYear = (y: string) => {
                            if (y.includes('BBY')) return -parseInt(y.replace('BBY', ''));
                            if (y.includes('ABY')) return parseInt(y.replace('ABY', ''));
                            return 0;
                        };
                        return parseYear(a.year) - parseYear(b.year);
                    });

                    setCharacterTimeline(sortedEvents);

                } catch (e) {
                    console.error("Failed to load films", e);
                } finally {
                    setLoadingFilms(false);
                }
            }
        };

        loadFilms();
    }, [selectedCharacter, name, navigate]);

    if (!selectedCharacter) return null;

    const id = getCharacterImageId(selectedCharacter.url);
    const imageUrl = id ? getCharacterImageUrl(id) : null;

    return (
        <div className="min-h-screen pt-24 px-4 pb-20 max-w-6xl mx-auto">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-holo-blue hover:text-white mb-8 transition-colors font-rajdhani uppercase tracking-widest"
            >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Return to Archives
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-fadeIn">
                {/* Profile Image */}
                <div className="col-span-1">
                    <div className="rounded-2xl overflow-hidden border border-holo-blue/30 shadow-[0_0_20px_rgba(0,229,255,0.2)] bg-black/50 relative group">
                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt={selectedCharacter.name}
                                className="w-full h-auto object-cover"
                                onError={(e) => (e.target as HTMLImageElement).src = 'https://placehold.co/400x600?text=No+Data'}
                            />
                        ) : (
                            <div className="aspect-[3/4] flex items-center justify-center text-holo-blue/50 font-orbitron">No Image Data</div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                            <h1 className="text-3xl font-orbitron font-bold text-white drop-shadow-lg">{selectedCharacter.name}</h1>
                        </div>
                    </div>
                </div>

                {/* Details & Timeline */}
                <div className="col-span-1 md:col-span-2 space-y-8">
                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-black/40 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
                        <div>
                            <span className="text-gray-500 text-sm font-rajdhani uppercase block">Height</span>
                            <span className="text-xl text-holo-blue font-orbitron">{selectedCharacter.height}cm</span>
                        </div>
                        <div>
                            <span className="text-gray-500 text-sm font-rajdhani uppercase block">Mass</span>
                            <span className="text-xl text-holo-blue font-orbitron">{selectedCharacter.mass}kg</span>
                        </div>
                        <div>
                            <span className="text-gray-500 text-sm font-rajdhani uppercase block">Born</span>
                            <span className="text-xl text-holo-blue font-orbitron">{selectedCharacter.birth_year}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 text-sm font-rajdhani uppercase block">Gender</span>
                            <span className="text-xl text-holo-blue font-orbitron capitalize">{selectedCharacter.gender}</span>
                        </div>
                    </div>

                    {/* Biography / Timeline */}
                    <div>
                        <h2 className="text-2xl font-orbitron text-white mb-6 flex items-center">
                            <Calendar className="w-6 h-6 mr-3 text-jedi-gold" />
                            Life Timeline
                        </h2>

                        <div className="relative border-l border-white/10 ml-3 space-y-8 pb-8">
                            {characterTimeline.map((event, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative pl-8"
                                >
                                    <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-holo-blue shadow-[0_0_8px_rgba(0,229,255,0.8)]"></span>

                                    <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-jedi-gold font-rajdhani font-bold text-lg">{event.year}</span>
                                            <span className="text-xs text-gray-500 uppercase tracking-wider bg-black/50 px-2 py-1 rounded">{event.movieTitle}</span>
                                        </div>
                                        <p className="text-gray-300 leading-relaxed font-rajdhani text-lg">
                                            {event.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}

                            {characterTimeline.length === 0 && (
                                <div className="pl-8 text-gray-500 font-rajdhani italic">
                                    No timeline data recorded in the archives for this individual.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Appearances */}
                    <div>
                        <h2 className="text-2xl font-orbitron text-white mb-6 flex items-center">
                            <Film className="w-6 h-6 mr-3 text-sith-red" />
                            Appearances
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {films.map(film => (
                                <span key={film.url} className="px-4 py-2 bg-black/60 border border-sith-red/30 rounded text-gray-300 hover:text-white hover:border-sith-red transition-colors cursor-default font-rajdhani">
                                    {film.title}
                                </span>
                            ))}
                            {loadingFilms && <span className="text-gray-500 animate-pulse">Scanning records...</span>}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default CharacterPage;
