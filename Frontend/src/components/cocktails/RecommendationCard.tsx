import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Plus, Info } from 'lucide-react';

interface RecommendationResult {
    id: string;
    name: string;
    image: string;
    match_percentage: number;
    category: string;
    instructions: string;
}

interface RecommendationCardProps {
    data: RecommendationResult;
    onAdd: (id: string) => void;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ data, onAdd }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -10 }}
            className="relative w-full aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl bg-[var(--card-color)] group"
        >
            {/* Match Badge */}
            <div className="absolute top-6 left-6 z-20">
                <div className="px-4 py-2 rounded-full bg-[var(--accent-color)] text-[var(--bg-color)] shadow-lg flex items-center gap-2">
                    <Sparkles size={14} fill="currentColor" />
                    <span className="text-xs font-bold tracking-widest">{data.match_percentage}% MATCH</span>
                </div>
            </div>

            {/* Info Button */}
            <button className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Info size={20} />
            </button>

            {/* Image */}
            <img
                src={data.image}
                alt={data.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-[var(--accent-color)] text-[10px] uppercase font-bold tracking-[0.2em] mb-1">{data.category}</p>
                <h4 className="text-3xl font-serif mb-4 leading-tight">{data.name}</h4>

                <div className="flex gap-3">
                    <button
                        onClick={() => onAdd(data.id)}
                        className="flex-1 h-14 rounded-2xl bg-white text-black font-bold flex items-center justify-center gap-2 hover:bg-[var(--accent-color)] hover:text-white transition-all active:scale-95"
                    >
                        <Plus size={20} />
                        Add to Menu
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default RecommendationCard;
