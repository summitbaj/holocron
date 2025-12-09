import React from 'react';
import { timelineData } from '../api/timelineData';
import TimelineEventCard from '../components/Timeline/TimelineEventCard';

const GalacticTimelinePage: React.FC = () => {
    // timelineData is already sorted in the file but let's ensure it.
    const sortedData = [...timelineData].sort((a, b) => a.year - b.year);

    return (
        <div className="min-h-screen pt-10">
            <div className="text-center mb-16 space-y-4">
                <h1 className="text-5xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-r from-sith-red to-orange-500 tracking-tight drop-shadow-2xl">
                    GALACTIC TIMELINE
                </h1>
                <p className="text-gray-400 font-rajdhani text-xl tracking-[0.2em] uppercase">
                    From the Dawn of the Jedi to the New Jedi Order
                </p>
            </div>

            <div className="relative py-10">
                {/* Center Line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-sith-red to-transparent opacity-30 transform -translate-x-1/2"></div>

                <div className="flex flex-col">
                    {sortedData.map((event, index) => (
                        <TimelineEventCard
                            key={event.id}
                            event={event}
                            index={index}
                            isAlternate={index % 2 === 0}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GalacticTimelinePage;
