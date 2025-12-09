import React from 'react';
import { Search } from 'lucide-react';



// Revamping to be a controlled component for better flexibility
interface SearchBarProps {
    value: string;
    onChange: (val: string) => void;
    onSearch: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, onSearch }) => {
    return (
        <div className="relative w-full max-w-2xl mx-auto">
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-holo-blue via-purple-500 to-sith-red rounded-lg blur opacity-40 group-hover:opacity-80 transition duration-700"></div>
                <div className="relative flex items-center bg-space-black rounded-lg border border-white/10 p-4 shadow-2xl">
                    <Search className="w-6 h-6 text-holo-blue mr-4 animate-pulse" />
                    <input
                        type="text"
                        className="bg-transparent border-none outline-none text-xl w-full text-white placeholder-gray-600 font-rajdhani tracking-wide focus:ring-0 uppercase"
                        placeholder="Search the archives..."
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                onSearch();
                            }
                        }}
                    />
                    <button
                        onClick={onSearch}
                        className="ml-2 px-4 py-1 text-xs font-orbitron border border-holo-blue/30 rounded text-holo-blue hover:bg-holo-blue hover:text-black transition-all"
                    >
                        INITIATE
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SearchBar;
