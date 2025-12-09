import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import CharacterPage from './pages/CharacterPage';
import GalacticTimelinePage from './pages/GalacticTimelinePage';
import MoviePage from './pages/MoviePage';
import CharactersPage from './pages/CharactersPage';

const App: React.FC = () => {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/character/:name" element={<CharacterPage />} />
                    <Route path="/movie/:id" element={<MoviePage />} />
                    <Route path="/characters" element={<CharactersPage />} />
                    <Route path="/galactic-timeline" element={<GalacticTimelinePage />} />
                </Routes>
            </Layout>
        </Router>
    );
};

export default App;
