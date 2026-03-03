import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, X, Loader2, Play, Info, Sparkles } from 'lucide-react';
import { externalApi } from '../services/api';

interface Drink {
    idDrink: string;
    strDrink: string;
    strDrinkThumb: string;
}

const Training: React.FC = () => {
    const [mode, setMode] = useState<'IDLE' | 'SUGGEST'>('IDLE');
    const [ingredients, setIngredients] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [allIngredients, setAllIngredients] = useState<any[]>([]);
    const [suggestions, setSuggestions] = useState<Drink[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedDrink, setSelectedDrink] = useState<any>(null);

    useEffect(() => {
        const loadIngredients = async () => {
            try {
                const list = await externalApi.listIngredients();
                setAllIngredients(list || []);
            } catch (error) {
                console.error('Failed to load ingredients', error);
            }
        };
        loadIngredients();
    }, []);

    const addIngredient = (name: string) => {
        if (!ingredients.includes(name)) {
            setIngredients([...ingredients, name]);
        }
        setSearchQuery('');
    };

    const removeIngredient = (name: string) => {
        setIngredients(ingredients.filter(i => i !== name));
    };

    const handleSuggest = async () => {
        if (ingredients.length === 0) return;
        setLoading(true);
        try {
            const resultsPerIngredient = await Promise.all(
                ingredients.map(ing => externalApi.filterByIngredient(ing))
            );
            const validResults = resultsPerIngredient.filter(r => r && r.length > 0);

            if (validResults.length === 0) {
                setSuggestions([]);
            } else {
                let intersection = validResults[0];
                for (let i = 1; i < validResults.length; i++) {
                    const ids = new Set(validResults[i].map((d: any) => d.idDrink));
                    intersection = intersection.filter((d: any) => ids.has(d.idDrink));
                }

                if (intersection.length < 5) {
                    const unionIds = new Set(intersection.map((d: any) => d.idDrink));
                    const union = [...intersection];
                    validResults.flat().forEach((d: any) => {
                        if (!unionIds.has(d.idDrink) && union.length < 24) {
                            union.push(d);
                            unionIds.add(d.idDrink);
                        }
                    });
                    setSuggestions(union);
                } else {
                    setSuggestions(intersection);
                }
            }
            setMode('SUGGEST');
        } catch (error) {
            console.error('Suggestion failed', error);
        } finally {
            setLoading(false);
        }
    };

    const viewDrinkDetails = async (id: string) => {
        setLoading(true);
        try {
            const detail = await externalApi.getById(id);
            setSelectedDrink(detail);
        } catch (error) {
            console.error('Failed to load drink details', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredSuggestionsList = searchQuery.length > 1
        ? allIngredients.filter(i => i.strIngredient1.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 8)
        : [];

    return (
        <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-primary)] pt-32 pb-40 px-6 md:px-20 font-sans selection:bg-[var(--accent-color)] selection:text-black">

            {/* Minimalist Top Bar */}
            <div className="flex flex-col items-center gap-12 z-10 mb-20 max-w-4xl mx-auto">
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setMode(mode === 'IDLE' ? 'SUGGEST' : 'IDLE')}
                    className="group flex items-center gap-3 px-8 h-12 rounded-full border border-[var(--text-primary)]/10 hover:border-[var(--accent-color)] transition-all bg-transparent"
                >
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-primary)]/40 group-hover:text-[var(--accent-color)] transition-colors">
                        {mode === 'IDLE' ? 'Enter Recommendations' : 'Close Studio'}
                    </span>
                    <div className="w-1 h-1 rounded-full bg-[var(--accent-color)]" />
                </motion.button>

                {mode === 'IDLE' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-40"
                    >
                        <h1 className="text-4xl md:text-5xl font-serif italic text-center opacity-10 tracking-tight">
                            Page under development
                        </h1>
                    </motion.div>
                )}
            </div>

            {/* Content Area */}
            {mode === 'SUGGEST' && (
                <div className="max-w-5xl mx-auto w-full space-y-24">
                    {/* Simplified Entry Area */}
                    <div className="space-y-8">
                        <div className="relative max-w-2xl mx-auto">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="What ingredients are at hand?"
                                className="w-full h-16 bg-transparent border-b border-[var(--text-primary)]/10 text-2xl font-serif italic outline-none focus:border-[var(--accent-color)] transition-all pb-4 text-center placeholder:opacity-20"
                            />

                            <AnimatePresence>
                                {filteredSuggestionsList.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 5 }}
                                        className="absolute top-full left-0 right-0 mt-4 bg-[var(--bg-color)] border border-[var(--text-primary)]/5 rounded-2xl overflow-hidden shadow-2xl z-[100]"
                                    >
                                        {filteredSuggestionsList.map((item, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => addIngredient(item.strIngredient1)}
                                                className="w-full h-12 px-6 flex items-center justify-center gap-3 hover:bg-[var(--accent-color)]/[0.05] hover:text-[var(--accent-color)] transition-all text-xs font-bold uppercase tracking-widest text-[var(--text-primary)]/40"
                                            >
                                                {item.strIngredient1}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="flex flex-wrap justify-center gap-2">
                            {ingredients.map((ing, idx) => (
                                <motion.button
                                    key={idx}
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    onClick={() => removeIngredient(ing)}
                                    className="px-4 h-8 bg-[var(--text-primary)]/5 border border-[var(--text-primary)]/5 rounded-full flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-[var(--text-primary)]/60 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/20 transition-all"
                                >
                                    {ing} <X size={12} />
                                </motion.button>
                            ))}
                        </div>

                        <div className="flex justify-center pt-8">
                            <button
                                disabled={ingredients.length === 0 || loading}
                                onClick={handleSuggest}
                                className="h-14 px-12 rounded-full border border-[var(--accent-color)]/30 text-[10px] uppercase font-bold tracking-[0.4em] text-[var(--accent-color)] hover:bg-[var(--accent-color)] hover:text-black transition-all flex items-center gap-4 disabled:opacity-10"
                            >
                                {loading ? <Loader2 className="animate-spin" size={16} /> : <><Sparkles size={14} /> Analyze Combinations</>}
                            </button>
                        </div>
                    </div>

                    {/* Results Grid - Tighter & Cleaner */}
                    <AnimatePresence>
                        {suggestions.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-12"
                            >
                                <div className="flex justify-center border-b border-[var(--text-primary)]/5 pb-6">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-30 italic">Curated Repertoire</span>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                                    {suggestions.map((drink) => (
                                        <motion.div
                                            key={drink.idDrink}
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            className="group cursor-pointer space-y-4"
                                            onClick={() => viewDrinkDetails(drink.idDrink)}
                                        >
                                            <div className="aspect-[4/5] rounded-xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                                                <img src={drink.strDrinkThumb} alt={drink.strDrink} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                                            </div>
                                            <h4 className="text-[11px] font-serif italic text-center text-[var(--text-primary)]/40 group-hover:text-[var(--text-primary)] transition-colors leading-tight px-2">{drink.strDrink}</h4>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}

            {/* Minimalist Detail Overly */}
            <AnimatePresence>
                {selectedDrink && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-[var(--bg-color)] flex items-center justify-center p-6 md:p-20 overflow-y-auto"
                    >
                        <div className="max-w-4xl w-full flex flex-col md:flex-row gap-16 item-start relative">
                            <button
                                onClick={() => setSelectedDrink(null)}
                                className="absolute -top-12 -right-12 text-[var(--text-primary)]/20 hover:text-[var(--text-primary)] transition-colors p-4"
                            >
                                <X size={24} />
                            </button>

                            <div className="md:w-1/2 shrink-0">
                                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                                    <img src={selectedDrink.strDrinkThumb} className="w-full h-full object-cover" alt={selectedDrink.strDrink} />
                                </div>
                            </div>

                            <div className="flex-1 space-y-16 py-8">
                                <div>
                                    <h1 className="text-6xl font-serif italic tracking-tighter mb-4">{selectedDrink.strDrink}</h1>
                                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-30">{selectedDrink.strCategory}</span>
                                </div>

                                <div className="grid grid-cols-1 gap-8">
                                    <div className="space-y-4">
                                        <h5 className="text-[10px] font-bold uppercase tracking-widest opacity-20">Components</h5>
                                        <div className="space-y-2">
                                            {[...Array(15)].map((_, i) => {
                                                const ing = selectedDrink[`strIngredient${i + 1}`];
                                                const measure = selectedDrink[`strMeasure${i + 1}`];
                                                if (!ing) return null;
                                                return (
                                                    <div key={i} className="flex justify-between items-baseline border-b border-[var(--text-primary)]/[0.03] pb-2">
                                                        <span className="text-sm font-serif italic">{ing}</span>
                                                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">{measure}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h5 className="text-[10px] font-bold uppercase tracking-widest opacity-20">Method</h5>
                                        <p className="text-sm font-serif italic text-[var(--text-primary)]/60 leading-relaxed font-light">
                                            {selectedDrink.strInstructions}
                                        </p>
                                    </div>
                                </div>

                                <button className="h-16 px-12 bg-[var(--text-primary)] text-[var(--bg-color)] rounded-full font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-[var(--accent-color)] hover:text-black transition-all">
                                    Initiate Build
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Training;
