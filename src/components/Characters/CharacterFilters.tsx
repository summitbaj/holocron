import React from 'react';

interface FilterState {
    search: string;
    gender: string;
    eyeColor: string;
    species: string;
}

interface CharacterFiltersProps {
    filters: FilterState;
    onFilterChange: (key: keyof FilterState, value: string) => void;
}

const CharacterFilters: React.FC<CharacterFiltersProps> = ({ filters, onFilterChange }) => {
    return (
        <div className="bg-black/60 border border-holo-blue/30 p-6 rounded-xl backdrop-blur-md mb-8">
            <h3 className="text-holo-blue font-orbitron text-xl mb-4 tracking-wider flex items-center">
                <span className="w-2 h-2 bg-holo-blue rounded-full mr-2 animate-pulse"></span>
                ARCHIVE FILTERS
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Search Input */}
                <div className="flex flex-col">
                    <label className="text-gray-400 font-rajdhani text-sm uppercase mb-2">Search Name</label>
                    <input
                        type="text"
                        placeholder="e.g. Luke Skywalker"
                        value={filters.search}
                        onChange={(e) => onFilterChange('search', e.target.value)}
                        className="bg-black/40 border border-holo-blue/30 text-white rounded p-2 focus:border-holo-blue focus:outline-none font-rajdhani placeholder-gray-600"
                    />
                </div>
                {/* Gender Filter */}
                <div className="flex flex-col">
                    <label className="text-gray-400 font-rajdhani text-sm uppercase mb-2">Gender</label>
                    <select
                        value={filters.gender}
                        onChange={(e) => onFilterChange('gender', e.target.value)}
                        className="bg-black/40 border border-holo-blue/30 text-white rounded p-2 focus:border-holo-blue focus:outline-none font-rajdhani"
                    >
                        <option value="">All</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="unknown">Unknown</option>
                        <option value="n/a">N/A</option>
                    </select>
                </div>

                {/* Eye Color Filter */}
                <div className="flex flex-col">
                    <label className="text-gray-400 font-rajdhani text-sm uppercase mb-2">Eye Color</label>
                    <select
                        value={filters.eyeColor}
                        onChange={(e) => onFilterChange('eyeColor', e.target.value)}
                        className="bg-black/40 border border-holo-blue/30 text-white rounded p-2 focus:border-holo-blue focus:outline-none font-rajdhani"
                    >
                        <option value="">All</option>
                        <option value="blue">Blue</option>
                        <option value="brown">Brown</option>
                        <option value="yellow">Yellow</option>
                        <option value="red">Red</option>
                        <option value="black">Black</option>
                        <option value="unknown">Unknown</option>
                    </select>
                </div>

                {/* Species Filter is tricky without pre-fetching species, but we can list common ones or fetch dynamically later. 
                   For now, let's hardcode a few known ones for the MVP, as fully dynamic might require complex lookups. 
                   Actually, SWAPI returns species as URLs, so filtering by "Human" means checking if the species array has the Human URL. 
                   Simplifying assumption: We check if the fetched char has species data loaded or just filter client side whatever we have.
                */}
                <div className="flex flex-col">
                    <label className="text-gray-400 font-rajdhani text-sm uppercase mb-2">Species</label>
                    <select
                        value={filters.species}
                        onChange={(e) => onFilterChange('species', e.target.value)}
                        className="bg-black/40 border border-holo-blue/30 text-white rounded p-2 focus:border-holo-blue focus:outline-none font-rajdhani"
                    >
                        <option value="">All</option>
                        <option value="Human">Human</option>
                        <option value="Droid">Droid</option>
                        <option value="Wookiee">Wookiee</option>
                        <option value="Rodian">Rodian</option>
                        <option value="Hutt">Hutt</option>
                        <option value="Yoda's species">Yoda's Species</option>
                        <option value="Trandoshan">Trandoshan</option>
                        <option value="Mon Calamari">Mon Calamari</option>
                        <option value="Ewok">Ewok</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default CharacterFilters;
