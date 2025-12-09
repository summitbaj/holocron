import React from 'react';
import { motion } from 'framer-motion';
import { SWCharacter } from '../../api/types';
import { getCharacterImageId, getCharacterImageUrl } from '../../api/swapi';

interface CharacterGridProps {
    characters: SWCharacter[];
    loading: boolean;
    onSelect: (character: SWCharacter) => void;
}

const CharacterGrid: React.FC<CharacterGridProps> = ({ characters, loading, onSelect }) => {
    if (loading && characters.length === 0) {
        return <div className="text-white text-center py-20 font-orbitron animate-pulse">Scanning Archive...</div>;
    }

    if (characters.length === 0) {
        return <div className="text-gray-400 text-center py-20 font-rajdhani text-xl">No entities match your query.</div>;
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.map((char, index) => {
                const id = getCharacterImageId(char.url);
                const imageUrl = id ? getCharacterImageUrl(id) : null;

                return (
                    <motion.div
                        key={char.url}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="group relative bg-black/40 border border-holo-blue/30 rounded-lg overflow-hidden cursor-pointer hover:border-holo-blue/80 hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all"
                        onClick={() => onSelect(char)}
                    >
                        {/* Image Container */}
                        <div className="relative aspect-[3/4] overflow-hidden bg-slate-900">
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt={char.name}
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://placehold.co/300x400?text=No+Image';
                                    }}
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-600 font-orbitron">
                                    No Data
                                </div>
                            )}

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                        </div>

                        {/* Name Label */}
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                            <h3 className="text-white font-orbitron text-lg tracking-wide drop-shadow-md group-hover:text-holo-blue transition-colors">
                                {char.name}
                            </h3>
                        </div>

                        {/* Tech details hidden by default, visible on hover - keeping it minimal as requested "faces" */}
                    </motion.div>
                );
            })}
        </div>
    );
};

export default CharacterGrid;
