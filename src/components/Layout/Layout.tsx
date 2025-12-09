import React from 'react';
import StarryBackground from '../UI/StarryBackground';
import Navbar from './Navbar';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen relative overflow-hidden">
            <StarryBackground />
            <Navbar />
            <main className="pt-20 container mx-auto px-4 pb-12">
                {children}
            </main>
        </div>
    );
};

export default Layout;
