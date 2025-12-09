import React from 'react';
import { motion } from 'framer-motion';
import { SWCharacter, SearchResultItem, TimelineEntry } from '../../api/types';
import { User, Clapperboard, ChevronRight } from 'lucide-react';

interface SearchResultsProps {
    results: SearchResultItem[];
    onSelect: (item: SearchResultItem) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ results, onSelect }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl px-4 pb-20">
            {results.map((item, index) => {
                const isMovie = 'yearLabel' in item;
                const uniqueKey = isMovie ? (item as TimelineEntry).id : (item as SWCharacter).url;

                return (
                    <motion.div
                        key={uniqueKey}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`
                            relative h-48 bg-black/40 border ${isMovie ? 'border-sith-red/50 hover:border-sith-red' : 'border-holo-blue/30 hover:border-holo-blue'} 
                            rounded-xl p-6 cursor-pointer group overflow-hidden backdrop-blur-sm transition-all hover:bg-white/5
                        `}
                        onClick={() => onSelect(item)}
                    >
                        {/* Scanline Effect */}
                        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20"></div>

                        <div className="flex flex-col h-full justify-between relative z-10">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className={`text-2xl font-orbitron font-bold ${isMovie ? 'text-sith-red drop-shadow-[0_0_5px_rgba(255,0,51,0.8)]' : 'text-holo-blue drop-shadow-[0_0_5px_rgba(0,229,255,0.8)]'}`}
                                    >
                                        {isMovie ? (item as TimelineEntry).title : (item as SWCharacter).name}
                                    </h3>
                                    {isMovie ? <Clapperboard className="w-5 h-5 text-sith-red/70" /> : <User className="w-5 h-5 text-holo-blue/70" />}
                                </div>
                                <div className="text-gray-400 font-rajdhani text-lg">
                                    {isMovie ? (
                                        <>
                                            <span className="block">{(item as TimelineEntry).yearLabel}</span>
                                            <span className="text-sm opacity-70">{(item as TimelineEntry).era}</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="block">Height: {(item as SWCharacter).height}</span>
                                            <span className="block">Mass: {(item as SWCharacter).mass}</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <span className={`flex items-center text-sm font-rajdhani uppercase tracking-wider ${isMovie ? 'text-sith-red' : 'text-holo-blue'} opacity-0 group-hover:opacity-100 transition-opacity`}
                                >
                                    Open Record <ChevronRight className="w-4 h-4 ml-1" />
                                </span>
                            </div>
                        </div>

                        {/* Decorative corners */}
                        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 group-hover:border-holo-blue transition-colors"></div>
                        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 group-hover:border-holo-blue transition-colors"></div>
                    </motion.div>
                );
            })}
        </div>
    );
};

export default SearchResults;
