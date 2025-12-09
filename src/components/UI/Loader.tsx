import React from 'react';
import { motion } from 'framer-motion';

const Loader: React.FC = () => {
    return (
        <div className="flex items-center justify-center p-8">
            <motion.div
                className="relative w-16 h-16"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
                <div className="absolute inset-0 border-2 border-t-holo-blue border-r-transparent border-b-holo-blue border-l-transparent rounded-full" />
                <div className="absolute inset-2 border-2 border-t-transparent border-r-sith-red border-b-transparent border-l-sith-red rounded-full opacity-70" />
            </motion.div>
        </div>
    );
};

export default Loader;
