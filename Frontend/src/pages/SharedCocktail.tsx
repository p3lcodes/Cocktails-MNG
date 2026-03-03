import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Wine,
    ArrowLeft,
    Share2,
    Loader2
} from 'lucide-react';
import { externalApi } from '../services/api';
import { useTheme } from '../context/ThemeContext';

const SharedCocktail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [drink, setDrink] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDrink = async () => {
            if (!id) return;
            try {
                const data = await externalApi.getById(id);
                setDrink(data);
            } catch (error) {
                console.error('Failed to fetch shared cocktail', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDrink();
    }, [id]);

    const getIngredients = (d: any) => {
        const ingredients = [];
        for (let i = 1; i <= 15; i++) {
            const name = d[`strIngredient${i}`];
            const measure = d[`strMeasure${i}`];
            if (name) ingredients.push({ name, measure: measure || '' });
        }
        return ingredients;
    };

    if (loading) {
        return (
            <div className={`min-h-screen flex flex-col items-center justify-center ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#fafafa] text-black'}`}>
                <Loader2 className="animate-spin opacity-20 mb-4" size={32} />
                <p className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-30">Decrypting Formula...</p>
            </div>
        );
    }

    if (!drink) {
        return (
            <div className={`min-h-screen flex flex-col items-center justify-center ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#fafafa] text-black'}`}>
                <h1 className="text-4xl font-serif italic mb-4">Formula Not Found</h1>
                <button onClick={() => navigate('/home')} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-all">
                    <ArrowLeft size={16} /> Back to Library
                </button>
            </div>
        );
    }

    return (
        <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#fafafa] text-black'}`}>
            {/* Header / Brand Overlay */}
            <div className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center z-50">
                <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/home')}>
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[var(--accent-color)]">
                        <Wine size={20} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-80 font-sans italic">P3L Formulation Access</span>
                </div>
                <button
                    onClick={() => navigate('/home')}
                    className="h-10 px-6 rounded-xl border border-white/10 bg-white/5 text-[9px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
                >
                    System Access
                </button>
            </div>

            <main className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`relative w-full overflow-hidden rounded-[48px] border border-current/5 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white shadow-2xl shadow-black/5'}`}
                >
                    <div className="grid grid-cols-1 md:grid-cols-[1fr,0.8fr,1.2fr] min-h-[70vh]">
                        {/* Column 1: Image */}
                        <div className="relative h-full min-h-[400px] md:min-h-0 bg-current/5 border-r border-current/5">
                            <img
                                src={drink.strDrinkThumb}
                                alt={drink.strDrink}
                                className="w-full h-full object-cover opacity-90"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                            <div className="absolute bottom-10 left-10 md:hidden space-y-2">
                                <label className="text-[8px] font-bold uppercase tracking-[0.4em] text-white/60">{drink.strAlcoholic}</label>
                                <h1 className="text-5xl font-serif italic text-white tracking-tighter">{drink.strDrink}</h1>
                            </div>
                        </div>

                        {/* Column 2: Profile & Ingredients */}
                        <div className="p-10 md:p-14 space-y-12 border-r border-current/5 bg-current/[0.01]">
                            <div className="hidden md:block space-y-2">
                                <label className="text-[9px] font-bold uppercase tracking-[0.4em] opacity-30">{drink.strAlcoholic}</label>
                                <h1 className="text-4xl font-serif italic tracking-tighter leading-tight">{drink.strDrink}</h1>
                            </div>

                            <div className="space-y-6">
                                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-20 border-b border-current/5 pb-4">Molecular Makeup</h4>
                                <div className="space-y-4">
                                    {getIngredients(drink).map((ing, i) => (
                                        <div key={i} className="flex justify-between items-baseline gap-4 group">
                                            <span className="text-base font-serif italic opacity-60 group-hover:opacity-100 transition-opacity">{ing.name}</span>
                                            <div className="flex-1 border-b border-dotted border-current/10" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-30">{ing.measure}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Column 3: Directions */}
                        <div className="p-10 md:p-14 flex flex-col justify-between">
                            <div className="space-y-12">
                                <div className="flex flex-wrap gap-4">
                                    <div className="px-4 py-2 rounded-full border border-current/10 text-[8px] font-bold uppercase tracking-widest opacity-40">{drink.strGlass}</div>
                                    <div className="px-4 py-2 rounded-full border border-current/10 text-[8px] font-bold uppercase tracking-widest opacity-40">{drink.strCategory}</div>
                                </div>

                                <div className="space-y-6">
                                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-20 border-b border-current/5 pb-4">Synthesis Instructions</h4>
                                    <ol className="space-y-4">
                                        {drink?.strInstructions?.split('.').filter((s: string) => s.trim().length > 0).map((step: string, i: number) => (
                                            <li key={i} className="flex gap-5 items-start text-lg font-serif italic opacity-60 leading-relaxed group">
                                                <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#d4af37] group-hover:text-current transition-colors mt-2">{(i + 1).toString().padStart(2, '0')}</span>
                                                <span>{step.trim()}.</span>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>

                            <div className="pt-12 flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => navigate('/home')}
                                    className="flex-1 h-14 rounded-2xl bg-current text-[var(--bg-color)] text-[10px] font-bold uppercase tracking-[0.3em] hover:opacity-90 transition-opacity"
                                >
                                    Join P3L Bar to Save
                                </button>
                                <button
                                    onClick={() => {
                                        const text = `Check out this cocktail formula on P3L Bar: ${drink.strDrink}`;
                                        if (navigator.share) {
                                            navigator.share({ title: drink.strDrink, text, url: window.location.href });
                                        } else {
                                            navigator.clipboard.writeText(window.location.href);
                                            alert('Link copied to clipboard');
                                        }
                                    }}
                                    className="h-14 px-8 rounded-2xl border border-current/10 flex items-center justify-center hover:bg-current/5 transition-colors group"
                                >
                                    <Share2 size={18} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Footer Brand */}
                <div className="mt-12 text-center opacity-10">
                    <p className="text-[10px] font-bold uppercase tracking-[1em]">Architecture by P3L Developers</p>
                </div>
            </main>
        </div>
    );
};

export default SharedCocktail;
