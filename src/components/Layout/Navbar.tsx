import React from 'react';
import { NavLink } from 'react-router-dom';
import { Layers, Rocket, Share2, Users } from 'lucide-react';
import clsx from 'clsx';

const Navbar: React.FC = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-space-black/80 backdrop-blur-md border-b border-white/10">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <Layers className="text-holo-blue w-8 h-8 animate-pulse" />
                    <span className="text-2xl font-orbitron font-bold tracking-widest text-white">HOLOCRON</span>
                </div>

                <div className="flex space-x-8">
                    <NavLink
                        to="/"
                        className={({ isActive }) => clsx(
                            "flex items-center space-x-2 px-3 py-1 rounded transition-colors duration-300",
                            isActive ? "text-holo-blue drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" : "text-gray-400 hover:text-white"
                        )}
                    >
                        <Share2 className="w-5 h-5" />
                        <span className="text-sm font-semibold uppercase tracking-wider">Character Search</span>
                    </NavLink>

                    <NavLink
                        to="/characters"
                        className={({ isActive }) => clsx(
                            "flex items-center space-x-2 px-3 py-1 rounded transition-colors duration-300",
                            isActive ? "text-jedi-gold drop-shadow-[0_0_8px_rgba(255,180,0,0.8)]" : "text-gray-400 hover:text-white"
                        )}
                    >
                        <Users className="w-5 h-5" />
                        <span className="text-sm font-semibold uppercase tracking-wider">Archives</span>
                    </NavLink>

                    <NavLink
                        to="/galactic-timeline"
                        className={({ isActive }) => clsx(
                            "flex items-center space-x-2 px-3 py-1 rounded transition-colors duration-300",
                            isActive ? "text-sith-red drop-shadow-[0_0_8px_rgba(255,0,51,0.8)]" : "text-gray-400 hover:text-white"
                        )}
                    >
                        <Rocket className="w-5 h-5" />
                        <span className="text-sm font-semibold uppercase tracking-wider">Galactic Timeline</span>
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
