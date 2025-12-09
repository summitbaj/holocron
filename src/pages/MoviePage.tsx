import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { timelineData } from '../api/timelineData'; // Assume we can import it
import { ArrowLeft, Clock, Film } from 'lucide-react';
import { motion } from 'framer-motion';

const MoviePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const movie = timelineData.find(m => m.id === id);

    if (!movie) {
        return <div className="text-white text-center pt-20">Record Not Found</div>;
    }

    return (
        <div className="min-h-screen pt-20 pb-20 px-4 max-w-4xl mx-auto">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-holo-blue hover:text-white mb-8 transition-colors font-rajdhani uppercase tracking-widest"
            >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Return to Archives
            </button>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-black/40 border border-sith-red/30 rounded-2xl p-8 backdrop-blur-md relative overflow-hidden"
            >
                {/* Glow behind */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-sith-red/10 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="flex items-start justify-between">
                        <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]">
                            {movie.title}
                        </h1>
                        <span className="px-4 py-2 border border-sith-red/50 text-sith-red font-rajdhani rounded bg-black/50 text-xl whitespace-nowrap">
                            {movie.yearLabel}
                        </span>
                    </div>

                    <div className="mt-4 flex items-center space-x-4 text-gray-400 font-rajdhani text-lg">
                        <span className="flex items-center"><Film className="w-4 h-4 mr-2" /> {movie.type.toUpperCase()}</span>
                        <span className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {movie.era}</span>
                    </div>

                    <p className="mt-8 text-xl text-gray-300 font-rajdhani leading-relaxed max-w-2xl">
                        {movie.description}
                    </p>

                    {/* KEY EVENTS TIMELINE */}
                    <div className="mt-16">
                        <h2 className="text-2xl font-orbitron text-sith-red mb-8 border-b border-sith-red/20 pb-2 inline-block">
                            Internal Chronology
                        </h2>

                        <div className="space-y-8 relative pl-4 border-l border-sith-red/20">
                            {movie.keyEvents?.map((event, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + (idx * 0.1) }}
                                    className="relative pl-6"
                                >
                                    {/* Timeline Dot */}
                                    <div className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-sith-red shadow-[0_0_8px_rgba(255,0,51,1)]"></div>

                                    <div className="text-holo-blue font-rajdhani text-sm mb-1">{event.year}</div>
                                    <div className="text-white font-rajdhani text-lg">{event.description}</div>
                                </motion.div>
                            ))}

                            {!movie.keyEvents && (
                                <div className="text-gray-500 italic">No specific internal events indexed for this record.</div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default MoviePage;
