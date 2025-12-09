import React, { useState } from 'react';
import SearchBar from '../components/Search/SearchBar';
import SearchResults from '../components/Search/SearchResults';
import Loader from '../components/UI/Loader';
import { searchArchives } from '../api/swapi';
import { SearchResultItem } from '../api/types';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResultItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const navigate = useNavigate();
    const setSelectedCharacter = useStore(state => state.setSelectedCharacter);
    const fetchFilmsForCharacter = useStore(state => state.fetchFilmsForCharacter);

    const handleSearch = async (forcedQuery?: string) => {
        const searchQuery = forcedQuery ?? query;
        if (!searchQuery.trim()) {
            setResults([]);
            setHasSearched(false);
            return;
        }
        setLoading(true);
        setHasSearched(true);
        try {
            const data = await searchArchives(searchQuery);
            setResults(data);
        } catch (error) {
            console.error('Search failed', error);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    // Auto-search effect
    React.useEffect(() => {
        const timer = setTimeout(() => {
            if (query.trim()) {
                handleSearch();
            } else {
                setResults([]); // Clear results if empty
            }
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [query]);

    const handleSelect = (item: SearchResultItem) => {
        if ('yearLabel' in item) {
            // It's a TimelineEntry (Movie/Series)
            navigate(`/movie/${item.id}`);
        } else {
            // It's a Character
            setSelectedCharacter(item);
            fetchFilmsForCharacter(item);
            navigate(`/character/${encodeURIComponent(item.name)}`);
        }
    };

    return (
        <div className="min-h-[calc(100vh-100px)] flex flex-col items-center pt-20">
            <div className="text-center mb-12 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h1 className="text-5xl md:text-7xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 tracking-tight drop-shadow-2xl">
                    GALACTIC ARCHIVES
                </h1>
                <p className="text-holo-blue font-rajdhani text-xl tracking-[0.2em] uppercase">
                    Access The History of the Galaxy
                </p>
            </div>

            <SearchBar
                value={query}
                onChange={setQuery}
                onSearch={handleSearch}
            />

            {loading && <div className="mt-12"><Loader /></div>}

            {!loading && hasSearched && results.length === 0 && (
                <div className="mt-12 text-gray-500 font-rajdhani text-xl">
                    No records found in the archives.
                </div>
            )}

            {!loading && (
                <SearchResults results={results} onSelect={handleSelect} />
            )}
        </div>
    );
};

export default HomePage;
