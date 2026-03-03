import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Wine,
    Trash2,
    FolderPlus,
    ArrowUpDown,
    ExternalLink,
    Search,
    MessageCircle,
    Copy as CopyIcon
} from 'lucide-react';
import { useMixologyStore } from '../store/mixologyStore';
import type { Cocktail } from '../store/mixologyStore';
import { useTheme } from '../context/ThemeContext';

const Collections: React.FC = () => {
    const { savedCocktails, duplicateCocktail, deleteCocktail } = useMixologyStore();
    const { theme } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSpirit, setSelectedSpirit] = useState('All');
    const [sortBy, setSortBy] = useState<'newest' | 'abv' | 'name'>('newest');

    const spirits = ['All', 'Vodka', 'Gin', 'Rum', 'Whiskey', 'Tequila', 'Mezcal', 'Brandy', 'Liqueur'];

    const filteredCocktails = useMemo(() => {
        let list = [...savedCocktails];

        if (searchQuery) {
            list = list.filter(c =>
                c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.baseSpirit.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (selectedSpirit !== 'All') {
            list = list.filter(c => c.baseSpirit === selectedSpirit);
        }

        list.sort((a, b) => {
            if (sortBy === 'newest') return b.createdAt - a.createdAt;
            if (sortBy === 'abv') return b.abv - a.abv;
            return a.name.localeCompare(b.name);
        });

        return list;
    }, [savedCocktails, searchQuery, selectedSpirit, sortBy]);

    return (
        <div className={`min-h-screen pt-32 pb-20 px-6 md:px-16 lg:px-32 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#fafafa] text-black'}`}>
            <header className="mb-20 space-y-16">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.4em] opacity-30">
                            <div className="w-8 h-[1px] bg-[var(--accent-color)]" />
                            Personal Archives
                        </div>
                        <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-none">Collections.</h1>
                        <p className="text-sm font-sans opacity-40 max-w-sm leading-relaxed">
                            Your private repertoire of curated formulations. Every build is preserved with precision governance and artisanal integrity.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-6 items-center">
                        <div className="relative w-full md:w-80 group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-100 transition-opacity" size={16} />
                            <input
                                type="text"
                                placeholder="Search archives..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-16 pl-16 pr-6 rounded-2xl bg-white/[0.02] border border-white/5 focus:border-[var(--accent-color)]/30 outline-none transition-all text-sm font-sans"
                            />
                        </div>
                        <button className="h-16 px-8 rounded-2xl bg-white text-black text-[9px] font-bold uppercase tracking-widest hover:bg-[var(--accent-color)] transition-colors flex items-center gap-3">
                            <FolderPlus size={16} /> New Set
                        </button>
                    </div>
                </div>

                {/* Refined Spirit Filters */}
                <div className="flex gap-3 overflow-x-auto pb-6 scrollbar-hide border-b border-white/5">
                    {spirits.map(s => (
                        <button
                            key={s}
                            onClick={() => setSelectedSpirit(s)}
                            className={`px-8 py-4 rounded-xl text-[9px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${selectedSpirit === s ? 'bg-white text-black' : 'bg-white/5 opacity-40 hover:opacity-100'}`}
                        >
                            {s}
                        </button>
                    ))}
                    <div className="ml-auto flex items-center gap-6 pl-10 border-l border-white/10">
                        <button
                            onClick={() => setSortBy(sortBy === 'newest' ? 'abv' : sortBy === 'abv' ? 'name' : 'newest')}
                            className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest opacity-30 hover:opacity-100 transition-opacity"
                        >
                            <ArrowUpDown size={14} /> Sort: {sortBy}
                        </button>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredCocktails.map((cocktail) => (
                        <CocktailCard
                            key={cocktail.id}
                            cocktail={cocktail}
                            onDuplicate={() => duplicateCocktail(cocktail.id)}
                            onDelete={() => deleteCocktail(cocktail.id)}
                            theme={theme}
                        />
                    ))}
                    {filteredCocktails.length === 0 && (
                        <div className="col-span-full py-32 text-center space-y-4 opacity-20">
                            <div className="text-6xl font-serif italic">Empty Cabinet</div>
                            <p className="text-[10px] font-bold uppercase tracking-widest">No cocktails found in this collection</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const CocktailCard = ({ cocktail, onDuplicate, onDelete, theme }: { cocktail: Cocktail, onDuplicate: () => void, onDelete: () => void, theme: string }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="group relative"
        >
            <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:border-white/10 transition-all space-y-8">
                <div className="flex justify-between items-start">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)]" />
                            <div className="text-[7px] font-bold uppercase tracking-widest opacity-40">Entry {cocktail.id.slice(0, 8)}</div>
                        </div>
                        <h3 className="text-2xl font-serif tracking-tight group-hover:text-[var(--accent-color)] transition-colors leading-tight italic">{cocktail.name}</h3>
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--accent-color)]/60">{cocktail.baseSpirit} • {cocktail.method}</p>
                    </div>
                    {/* Visual Glass Thumbnail - Ultra Modern */}
                    <div className="w-16 h-20 rounded-2xl flex items-center justify-center border border-white/10 bg-black relative overflow-hidden group-hover:border-[var(--accent-color)]/30 transition-colors">
                        <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${cocktail.abv}% ` }}
                            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[var(--accent-color)] to-[var(--accent-color)]/20 opacity-30"
                        />
                        <Wine size={20} className="relative z-10 opacity-30" />
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                        <span className="block text-[7px] font-bold uppercase opacity-20 mb-1">ABV</span>
                        <span className="text-lg font-serif italic">{cocktail.abv}%</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                        <span className="block text-[7px] font-bold uppercase opacity-20 mb-1">Glass</span>
                        <span className="text-[8px] font-bold uppercase tracking-tighter truncate px-1">{cocktail.glassType}</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                        <span className="block text-[7px] font-bold uppercase opacity-20 mb-1">Vol</span>
                        <span className="text-lg font-serif italic">{cocktail.ingredients.reduce((s, i) => s + i.amount, 0)}ml</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    {cocktail.flavorTags.map(tag => (
                        <span key={tag} className="px-4 py-1.5 rounded-full bg-white/[0.03] text-[7px] font-bold uppercase tracking-widest opacity-40">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex justify-between items-center pt-8 border-t border-white/5">
                    <div className="flex gap-4">
                        <button
                            onClick={() => {
                                const text = `Signature Formulation: ${cocktail.name} \nBase: ${cocktail.baseSpirit} \nABV: ${cocktail.abv}%\nMethod: ${cocktail.method} \n\nView on P3L Mixology Archive.`;
                                window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                            }}
                            className="p-3 rounded-xl hover:bg-white/5 transition-colors opacity-30 hover:opacity-100"
                        >
                            <MessageCircle size={14} />
                        </button >
                        <button onClick={() => { navigator.clipboard.writeText(cocktail.name); alert('Name copied'); }} className="p-2 hover:bg-white/5 rounded-lg transition-colors opacity-40 hover:opacity-100"><CopyIcon size={14} /></button>
                        <button onClick={onDelete} className="p-3 rounded-xl hover:bg-red-500/10 hover:text-red-500 transition-colors opacity-30 hover:opacity-100"><Trash2 size={14} /></button>
                    </div >
                    <button className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-widest hover:text-[var(--accent-color)] transition-colors opacity-40 hover:opacity-100">
                        Details <ExternalLink size={12} />
                    </button>
                </div >
            </div >
        </motion.div >
    );
};

export default Collections;
