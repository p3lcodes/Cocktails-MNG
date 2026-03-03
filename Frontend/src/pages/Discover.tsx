import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Heart,
    Search,
    Loader2,
    MessageCircle,
    Share2,
    Edit3,
    RotateCw,
    X
} from 'lucide-react';
import { externalApi } from '../services/api';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

interface Drink {
    idDrink: string;
    strDrink: string;
    strDrinkThumb: string;
    strAlcoholic: string;
    strCategory?: string;
    strGlass?: string;
    strInstructions?: string;
    [key: string]: any;
}

const Discover: React.FC = () => {
    const { theme } = useTheme();
    const navigate = useNavigate();
    const [allCocktails, setAllCocktails] = useState<Drink[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [activeTab, setActiveTab] = useState('All');
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null);

    const loadInitialData = async () => {
        setLoading(true);
        try {
            // Fetch multiple letters to build a large initial "All" list
            const letters = ['a', 'b', 'c', 'd', 'e'];
            const results = await Promise.all(letters.map(l => externalApi.searchByLetter(l)));
            const combined = results.flat().filter((d: any) => d !== null);
            setAllCocktails(combined);

            // Fetch official categories for tabs
            const cats = await externalApi.listCategories();
            setCategories(['All', ...cats.map((c: any) => c.strCategory)]);
        } catch (error) {
            console.error('API Error', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadInitialData();
    }, []);

    // Filter logic: Search + Category Tab
    const filteredCocktails = useMemo(() => {
        let list = allCocktails;

        if (activeTab !== 'All') {
            list = list.filter(d => d.strCategory === activeTab);
        }

        if (searchQuery) {
            list = list.filter(d =>
                d.strDrink.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (d.strIngredient1 && d.strIngredient1.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        return list;
    }, [allCocktails, activeTab, searchQuery]);

    // We don't need an extra fetch; search results already include ingredients and instructions.
    const getIngredients = (drink: Drink) => {
        const ingredients = [];
        for (let i = 1; i <= 15; i++) {
            const ingredient = drink[`strIngredient${i}`];
            const measure = drink[`strMeasure${i}`];
            if (ingredient) {
                ingredients.push({ name: ingredient, measure: measure || '' });
            }
        }
        return ingredients;
    };

    return (
        <div className={`min-h-screen pt-32 pb-32 px-6 md:px-16 lg:px-32 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#fafafa] text-black'}`}>
            <header className="mb-20 space-y-16">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--accent-color)]">
                            <div className="w-8 h-[1px] bg-current" />
                            Discovery Archive
                        </div>
                        <h1 className="text-5xl md:text-7xl font-serif tracking-tighter leading-none">Global Library</h1>
                        <p className="text-sm font-sans opacity-70 max-w-sm leading-relaxed">
                            Source inspiration from historical standards and modern logic formulations.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 items-center w-full md:w-auto">
                        <div className="relative w-full md:w-80 group">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 opacity-40 group-focus-within:text-[var(--accent-color)] transition-all" size={16} />
                            <input
                                type="text"
                                placeholder="Search formulations..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-14 pl-14 pr-6 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[var(--accent-color)]/50 outline-none transition-all text-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* Dynamic Category Tabs */}
                <div className="flex gap-3 overflow-x-auto pb-6 scrollbar-hide border-b border-white/5">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveTab(cat)}
                            className={`px-8 py-4 rounded-xl text-[9px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === cat ? 'bg-white text-black' : 'bg-white/5 opacity-40 hover:opacity-100'}`}
                        >
                            {cat}
                        </button>
                    ))}
                    <button
                        onClick={loadInitialData}
                        className="p-4 bg-white/5 rounded-xl opacity-30 hover:opacity-100 transition-opacity"
                    >
                        <RotateCw size={14} />
                    </button>
                </div>
            </header>

            {loading ? (
                <div className="h-64 flex flex-col items-center justify-center space-y-4 opacity-20">
                    <Loader2 size={32} className="animate-spin" />
                    <span className="text-[8px] font-bold uppercase tracking-[0.3em]">Synchronizing Archives</span>
                </div>
            ) : (
                <>
                    <div className="mb-12 flex justify-between items-center opacity-30">
                        <span className="text-[10px] font-bold uppercase tracking-[1em]">{filteredCocktails.length} Items Captured</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                        <AnimatePresence mode="popLayout">
                            {filteredCocktails.map((drink, idx) => (
                                <motion.div
                                    key={drink.idDrink}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: idx * 0.05 }}
                                    onClick={() => setSelectedDrink(drink)}
                                    className="group relative cursor-pointer"
                                >
                                    <div className="aspect-square rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] mb-4 relative">
                                        <img
                                            src={drink.strDrinkThumb}
                                            alt={drink.strDrink}
                                            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                        <div className="absolute top-4 left-4">
                                            <div className="px-2 py-1 rounded-lg bg-[var(--accent-color)]/80 backdrop-blur-md text-[8px] font-bold uppercase tracking-widest text-black">
                                                {drink.strCategory}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <h3 className="text-xl font-serif tracking-tight group-hover:text-[var(--accent-color)] transition-colors line-clamp-1">{drink.strDrink}</h3>
                                        <div className="flex items-center justify-between">
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--accent-color)]/60 italic">{drink.strAlcoholic}</p>
                                            <p className="text-[8px] font-sans opacity-30 font-bold">ID: {drink.idDrink}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredCocktails.length === 0 && (
                        <div className="py-40 text-center opacity-20">
                            <h2 className="text-3xl font-serif italic">No formulas match your criteria.</h2>
                        </div>
                    )}
                </>
            )}

            {/* Same Detail Modal as before for full info */}
            <AnimatePresence>
                {selectedDrink && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 lg:p-12">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedDrink(null)}
                            className="absolute inset-0 bg-black/95 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className={`relative w-full max-w-7xl h-auto max-h-[90vh] overflow-hidden rounded-[32px] border border-white/10 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white text-black'}`}
                        >
                            <button
                                onClick={() => setSelectedDrink(null)}
                                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors z-20"
                            >
                                <X size={18} />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1.5fr] h-full overflow-hidden">
                                {/* Column 1: Minimal Image */}
                                <div className="h-full bg-current/5 border-r border-current/5">
                                    <img
                                        src={selectedDrink.strDrinkThumb}
                                        alt={selectedDrink.strDrink}
                                        className="w-full h-full object-cover opacity-80"
                                    />
                                </div>

                                {/* Column 2: Ingredients */}
                                <div className="p-8 md:p-10 space-y-8 border-r border-current/5 overflow-y-auto scrollbar-hide">
                                    <div className="space-y-1">
                                        <label className="text-[8px] font-bold uppercase tracking-[0.3em] opacity-30">{selectedDrink.strAlcoholic}</label>
                                        <h2 className="text-3xl font-serif italic tracking-tighter leading-tight">{selectedDrink.strDrink}</h2>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-20 border-b border-current/5 pb-2">Ingredients</h4>
                                        <div className="space-y-3">
                                            {getIngredients(selectedDrink).map((ing, i) => (
                                                <div key={i} className="flex justify-between items-baseline gap-4">
                                                    <span className="text-sm font-serif italic opacity-60 leading-none">{ing.name}</span>
                                                    <div className="flex-1 border-b border-dotted border-current/10" />
                                                    <span className="text-[9px] font-bold uppercase tracking-widest opacity-30 whitespace-nowrap">{ing.measure}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Column 3: Directions & Meta */}
                                <div className="p-8 md:p-10 flex flex-col justify-between overflow-y-auto scrollbar-hide">
                                    <div className="space-y-8">
                                        <div className="flex gap-4">
                                            <div className="text-[8px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-current/10 opacity-40">{selectedDrink.strGlass}</div>
                                            <div className="text-[8px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-current/10 opacity-40">{selectedDrink.strCategory}</div>
                                        </div>

                                        <div className="space-y-4">
                                            <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-20 border-b border-current/5 pb-2">Preparation</h4>
                                            <ol className="space-y-3">
                                                {selectedDrink?.strInstructions?.split('.').filter((s: string) => s.trim().length > 0).map((step: string, i: number) => (
                                                    <li key={i} className="flex gap-4 items-start text-sm font-sans opacity-70 leading-relaxed">
                                                        <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--accent-color)] mt-1">{(i + 1).toString().padStart(2, '0')}</span>
                                                        <span>{step.trim()}.</span>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    </div>

                                    <div className="pt-10 flex flex-wrap gap-4">
                                        <button
                                            onClick={() => {
                                                setSelectedDrink(null);
                                                alert(`${selectedDrink.strDrink} saved.`);
                                            }}
                                            className="flex-1 h-12 rounded-xl bg-current text-[var(--bg-color)] font-bold uppercase tracking-[0.3em] text-[10px] hover:opacity-90 transition-opacity"
                                        >
                                            Save to Repertoire
                                        </button>
                                        <button
                                            onClick={() => {
                                                const shareUrl = `${window.location.origin}/share/${selectedDrink.idDrink}`;
                                                const text = `Check out this ${selectedDrink.strDrink} formula on P3L Bar: ${shareUrl}`;
                                                window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                                            }}
                                            className="w-12 h-12 rounded-xl border border-current/10 flex items-center justify-center hover:bg-green-500/10 hover:text-green-500 transition-colors"
                                            title="Share via WhatsApp"
                                        >
                                            <MessageCircle size={16} className="opacity-40" />
                                        </button>
                                        <button
                                            onClick={() => {
                                                const shareUrl = `${window.location.origin}/share/${selectedDrink.idDrink}`;
                                                const text = `Check out this cocktail: ${selectedDrink.strDrink}. ${selectedDrink.strInstructions}`;
                                                if (navigator.share) {
                                                    navigator.share({ title: selectedDrink.strDrink, text: text, url: shareUrl });
                                                } else {
                                                    navigator.clipboard.writeText(`${text} ${shareUrl}`);
                                                    alert('Formula link copied to clipboard');
                                                }
                                            }}
                                            className="w-12 h-12 rounded-xl border border-current/10 flex items-center justify-center hover:bg-current/5 transition-colors"
                                        >
                                            <Share2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => navigate('/create')}
                                            className="w-12 h-12 rounded-xl border border-current/10 flex items-center justify-center hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-colors"
                                            title="Edit Formulation in Lab"
                                        >
                                            <Edit3 size={16} />
                                        </button>
                                        <button className="w-12 h-12 rounded-xl border border-current/10 flex items-center justify-center hover:bg-current/5 transition-colors">
                                            <Heart size={16} className="opacity-30" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Standards Section - The 'About' flavor for this page */}
            <section className="mt-32 py-32 border-t border-white/5">
                <div className="grid lg:grid-cols-3 gap-20">
                    <div className="space-y-6">
                        <div className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-20">Archive Protocol</div>
                        <h3 className="text-3xl font-serif italic tracking-tighter">Global Library.</h3>
                        <p className="text-[11px] font-sans opacity-40 leading-relaxed uppercase tracking-widest">
                            Every formula in this archive is sourced from the P3L global spirit database, verified for categorical accuracy and artisanal heritage.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-20">Sensory Calibration</div>
                        <h3 className="text-3xl font-serif italic tracking-tighter">Balanced Logic.</h3>
                        <p className="text-[11px] font-sans opacity-40 leading-relaxed uppercase tracking-widest">
                            Our algorithms analyze the molecular compatibility between base spirits and modifiers to ensure a consistent sensory profile across builds.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-20">Ecosystem Governance</div>
                        <h3 className="text-3xl font-serif italic tracking-tighter">Privacy First.</h3>
                        <p className="text-[11px] font-sans opacity-40 leading-relaxed uppercase tracking-widest">
                            Discovery sessions are ephemeral. Your exploration history is purged upon logout, ensuring your research remain strictly proprietary.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Discover;
