import React from 'react';
import { motion } from 'framer-motion';
import { TimelineEntry } from '../../api/types';
import { Calendar } from 'lucide-react';

interface TimelineEventCardProps {
    event: TimelineEntry;
    index: number;
    isAlternate?: boolean;
}

const TimelineEventCard: React.FC<TimelineEventCardProps> = ({ event, index, isAlternate }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: isAlternate ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative flex items-center justify-between w-full mb-8 ${isAlternate ? 'flex-row-reverse' : ''}`}
        >
            {/* Spacer for the other side of the timeline */}
            <div className="w-5/12 hidden md:block" />

            {/* Center Line Dot */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-holo-blue border-2 border-white shadow-[0_0_10px_rgba(0,229,255,0.8)] z-10"></div>

            {/* Content Card */}
            <div className="w-full md:w-5/12 bg-black/60 border border-white/10 backdrop-blur-md rounded-xl p-6 hover:border-holo-blue/50 transition-colors group">
                <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold px-2 py-1 rounded bg-white/5 border border-white/5 uppercase tracking-wider ${event.type === 'movie' ? 'text-yellow-400' : 'text-green-400'}`}>
                        {event.type}
                    </span>
                    <span className="text-holo-blue font-orbitron font-bold">{event.yearLabel}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-holo-blue transition-colors font-orbitron">{event.title}</h3>
                <p className="text-sm text-gray-400 font-rajdhani leading-relaxed mb-4">{event.description}</p>

                <div className="flex items-center text-xs text-gray-500 space-x-4 border-t border-white/5 pt-3">
                    <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{event.era}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default TimelineEventCard;
