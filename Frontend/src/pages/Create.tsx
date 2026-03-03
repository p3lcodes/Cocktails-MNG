import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Trash2,
    Dices,
    Scale,
    Beaker,
    Search
} from 'lucide-react';
import { externalApi } from '../services/api';
import { useMixologyStore } from '../store/mixologyStore';
import { useTheme } from '../context/ThemeContext';

const Create: React.FC = () => {
    const {
        currentCocktail,
        setName,
        setBaseSpirit,
        addIngredient,
        updateIngredient,
        removeIngredient,
        setMethod,
        setGlassType,
        toggleFlavorTag,
        saveCocktail,
        randomize,
        resetCurrent
    } = useMixologyStore();

    const { theme } = useTheme();
    const [servingScale, setServingScale] = useState(1);

    const spirits = ['Vodka', 'Gin', 'Rum', 'Whiskey', 'Tequila', 'Mezcal', 'Brandy', 'Liqueur'];
    const methods = ['Shaken', 'Stirred', 'Built', 'Blended', 'Layered'];
    const glasses = ['Highball', 'Martini', 'Rocks', 'Coupe', 'Nick & Nora'];
    const tags = ['Fruity', 'Sweet', 'Bitter', 'Sour', 'Herbal', 'Spicy', 'Strong'];

    const handleAddIngredient = () => {
        addIngredient({ name: '', amount: 30, abv: 0, sugar: 0, acid: 0, bitter: 0 });
    };

    return (
        <div className={`min-h-screen pt-32 pb-20 px-6 md:px-16 lg:px-32 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#fafafa] text-black'}`}>
            <header className="mb-20 space-y-16">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.4em] opacity-30">
                            <div className="w-8 h-[1px] bg-[var(--accent-color)]" />
                            Creative Laboratory
                        </div>
                        <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-none">Design.</h1>
                        <p className="text-sm font-sans opacity-40 max-w-sm leading-relaxed">
                            Formulate high-performance builds with computational precision. Every ingredient is a mathematical variable in the sensory equation.
                        </p>
                    </div>

                </div>
            </header>

            <div className="mb-16 p-6 rounded-[24px] border border-white/5 bg-white/[0.01] flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-color)]/10 text-[var(--accent-color)] flex items-center justify-center">
                        <Beaker size={18} />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest">Algorithmic Synthesis</h3>
                        <p className="text-[10px] font-sans opacity-40 uppercase tracking-[0.2em] mt-1">Harness the global API for rapid formulation.</p>
                    </div>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <button onClick={randomize} className="flex-1 md:flex-none h-12 px-6 rounded-xl border border-white/10 hover:border-white/20 transition-colors text-[9px] font-bold uppercase tracking-widest flex items-center justify-center gap-3">
                        <Dices size={14} /> Local Math
                    </button>
                    <button onClick={async () => {
                        const random = await externalApi.getRandom();
                        if (random) {
                            alert(`System suggested: ${random.strDrink}. Loading formula...`);
                            resetCurrent();
                        }
                    }} className="flex-1 md:flex-none h-12 px-8 rounded-xl bg-white text-black text-[9px] font-bold uppercase tracking-widest hover:bg-[var(--accent-color)] transition-colors flex items-center justify-center gap-3">
                        <Search size={14} /> Fetch Global Standard
                    </button>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
                {/* Left Panel: Inputs */}
                <div className="space-y-10">
                    <section className="space-y-4">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30">Basic Info</h3>
                        <div className="grid gap-6">
                            <div className="space-y-2">
                                <label className="text-[9px] font-bold uppercase opacity-50">Cocktail Name</label>
                                <input
                                    type="text"
                                    value={currentCocktail.name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. The Golden Hour"
                                    className="w-full bg-current/5 border-b border-current/10 py-4 px-2 focus:border-[#c5a059] outline-none transition-colors text-xl font-serif italic"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[9px] font-bold uppercase opacity-50">Base Spirit</label>
                                    <select
                                        value={currentCocktail.baseSpirit}
                                        onChange={(e) => setBaseSpirit(e.target.value)}
                                        className="w-full bg-current/5 border-b border-current/10 py-3 px-2 focus:border-[#c5a059] outline-none transition-colors appearance-none"
                                    >
                                        {spirits.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-bold uppercase opacity-50">Glass Type</label>
                                    <select
                                        value={currentCocktail.glassType}
                                        onChange={(e) => setGlassType(e.target.value as any)}
                                        className="w-full bg-current/5 border-b border-current/10 py-3 px-2 focus:border-[#c5a059] outline-none transition-colors appearance-none"
                                    >
                                        {glasses.map(g => <option key={g} value={g}>{g}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30">Ingredients</h3>
                            <button onClick={handleAddIngredient} className="text-[9px] font-bold uppercase tracking-widest flex items-center gap-2 hover:text-[#c5a059] transition-colors">
                                <Plus size={14} /> Add Ingredient
                            </button>
                        </div>
                        <div className="space-y-4">
                            <AnimatePresence>
                                {currentCocktail.ingredients.map((ing) => (
                                    <motion.div
                                        key={ing.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="grid grid-cols-[1fr,80px,80px,40px] gap-4 items-end"
                                    >
                                        <div className="space-y-1">
                                            <input
                                                placeholder="Ingredient Name"
                                                value={ing.name}
                                                onChange={(e) => updateIngredient(ing.id, { name: e.target.value })}
                                                className="w-full bg-current/5 border-b border-current/10 py-2 px-2 focus:border-white/40 outline-none text-sm"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[7px] font-bold uppercase opacity-30">Qty (ml)</label>
                                            <input
                                                type="number"
                                                value={ing.amount}
                                                onChange={(e) => updateIngredient(ing.id, { amount: Number(e.target.value) })}
                                                className="w-full bg-current/5 border-b border-current/10 py-2 px-2 focus:border-white/40 outline-none text-sm font-mono"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[7px] font-bold uppercase opacity-30">ABV%</label>
                                            <input
                                                type="number"
                                                value={ing.abv}
                                                onChange={(e) => updateIngredient(ing.id, { abv: Number(e.target.value) })}
                                                className="w-full bg-current/5 border-b border-current/10 py-2 px-2 focus:border-white/40 outline-none text-sm font-mono"
                                            />
                                        </div>
                                        <button onClick={() => removeIngredient(ing.id)} className="h-9 flex items-center justify-center text-red-500/40 hover:text-red-500 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </section>

                    <section className="space-y-6">
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30">Method</h3>
                                <div className="flex flex-wrap gap-2">
                                    {methods.map(m => (
                                        <button
                                            key={m}
                                            onClick={() => setMethod(m as any)}
                                            className={`px-4 py-2 rounded-full text-[9px] font-bold uppercase tracking-widest border transition-all ${currentCocktail.method === m ? 'bg-[#c5a059] text-black border-[#c5a059]' : 'border-current/10 hover:border-current/30'}`}
                                        >
                                            {m}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30">Flavor Tags</h3>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map(t => (
                                        <button
                                            key={t}
                                            onClick={() => toggleFlavorTag(t)}
                                            className={`px-4 py-2 rounded-full text-[9px] font-bold uppercase tracking-widest border transition-all ${currentCocktail.flavorTags.includes(t) ? 'bg-current text-[var(--bg-color)] border-current' : 'border-current/10 hover:border-current/30'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Right Panel: Summary & Stats */}
                <div className="space-y-8">
                    <div className={`p-10 rounded-[40px] sticky top-32 border border-current/5 overflow-hidden relative ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white shadow-xl shadow-black/5'}`}>
                        {/* Decorative background element */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#c5a059]/5 rounded-full blur-[100px] -mr-32 -mt-32" />

                        <div className="relative z-10 space-y-12">
                            <div className="space-y-6">
                                <div className="flex justify-between items-end">
                                    <div className="space-y-1">
                                        <h2 className="text-4xl font-serif italic">{currentCocktail.name || 'Untitled Cocktail'}</h2>
                                        <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">{currentCocktail.baseSpirit} • {currentCocktail.method}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-5xl font-serif italic text-[#c5a059]">{currentCocktail.abv}</span>
                                        <span className="text-xs font-bold uppercase tracking-widest opacity-20 ml-2">ABV%</span>
                                    </div>
                                </div>
                                <div className="h-[1px] bg-current/5" />
                            </div>

                            <div className="grid grid-cols-3 gap-8">
                                <BalanceBar label="Sweet" value={currentCocktail.balance.sweet} color="bg-orange-400" />
                                <BalanceBar label="Sour" value={currentCocktail.balance.sour} color="bg-yellow-400" />
                                <BalanceBar label="Bitter" value={currentCocktail.balance.bitter} color="bg-red-400" />
                            </div>

                            <div className="space-y-6">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] opacity-30">Proportion Analysis</h4>
                                    <div className="flex items-center gap-4">
                                        <label className="text-[8px] font-bold uppercase opacity-30 flex items-center gap-2">
                                            <Scale size={12} /> Scale Batch
                                        </label>
                                        <input
                                            type="number"
                                            value={servingScale}
                                            onChange={(e) => setServingScale(Number(e.target.value))}
                                            className="w-12 bg-transparent border-b border-current/20 text-center outline-none text-xs font-mono"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {currentCocktail.ingredients.map(ing => (
                                        <div key={ing.id} className="flex justify-between items-center text-xs">
                                            <span className="opacity-60">{ing.name || 'Anonymous Ing.'}</span>
                                            <div className="flex items-center gap-4">
                                                <div className="w-32 h-1 bg-current/5 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${(ing.amount / 150) * 100}%` }}
                                                        className="h-full bg-current/20"
                                                    />
                                                </div>
                                                <span className="font-mono opacity-80 w-12 text-right">{ing.amount * servingScale}ml</span>
                                            </div>
                                        </div>
                                    ))}
                                    {currentCocktail.ingredients.length === 0 && (
                                        <div className="py-8 text-center border border-dashed border-current/10 rounded-2xl opacity-20 text-[10px] uppercase font-bold tracking-widest">
                                            No ingredients added
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="pt-6">
                                <button
                                    onClick={saveCocktail}
                                    disabled={!currentCocktail.name || currentCocktail.ingredients.length === 0}
                                    className="w-full h-20 rounded-full bg-[#c5a059] text-black font-bold uppercase tracking-[0.5em] text-[10px] shadow-2xl shadow-[#c5a059]/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 disabled:grayscale disabled:hover:scale-100"
                                >
                                    Add to Collection
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BalanceBar = ({ label, value, color }: { label: string, value: number, color: string }) => (
    <div className="space-y-3">
        <label className="text-[8px] font-bold uppercase tracking-widest opacity-30 text-center block">{label}</label>
        <div className="h-32 w-full bg-current/5 rounded-2xl overflow-hidden relative border border-current/5">
            <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(value / 10) * 100}%` }}
                className={`absolute bottom-0 left-0 right-0 ${color} opacity-40`}
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-serif italic">{Math.round(value * 10)}%</span>
            </div>
        </div>
    </div>
);

export default Create;
