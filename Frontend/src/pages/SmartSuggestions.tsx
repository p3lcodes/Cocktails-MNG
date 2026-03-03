import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Search,
    Sparkles,
    Zap,
    Flame,
    CheckCircle2,
    AlertCircle,
    ArrowRight,
    TrendingUp,
    Radar
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SmartSuggestions: React.FC = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();

    const suggestions = [
        {
            id: 'dawa',
            name: t('dawaTitle'),
            match: 100,
            missing: 0,
            strength: 7,
            difficulty: 'Artisan',
            balance: { sweet: 6, sour: 8, bitter: 1, strong: 7 },
            reason: "The national treasure. Perfect match for your Lime and Honey inventory.",
            recipe: {
                ingredients: [
                    { id: '1', name: 'Premium Vodka', amount: 60, color: '#FFFFFF' },
                    { id: '2', name: 'Fresh Lime Wedges', amount: 30, color: '#bef264' },
                    { id: '3', name: 'Kenya Honey', amount: 15, color: '#f59e0b' },
                ],
                sliders: { sweetness: 6, sourness: 8, strength: 7, bitterness: 1 }
            }
        },
        {
            id: 'nairobi_gin',
            name: t('nairobiTitle'),
            match: 88,
            missing: 1,
            missingItem: 'Procera Gin',
            strength: 6,
            difficulty: 'Intermediate',
            balance: { sweet: 4, sour: 6, bitter: 4, strong: 6 },
            reason: "A modern Nairobi classic. Pairs your Passion Fruit with earthy botanical notes.",
            recipe: {
                ingredients: [
                    { id: '1', name: 'Procera Blue Dot Gin', amount: 50, color: '#e0e7ff' },
                    { id: '2', name: 'Fresh Passion Fruit', amount: 40, color: '#7c2d12' },
                    { id: '3', name: 'Pineapple Juice', amount: 60, color: '#fef3c7' },
                ],
                sliders: { sweetness: 4, sourness: 6, strength: 6, bitterness: 4 }
            }
        }
    ];

    const loadIntoStudio = (recipe: any) => {
        // In a real app, we'd use a store or location state
        navigate('/create', { state: { preloadedRecipe: recipe } });
    };

    return (
        <div className="min-h-screen bg-[var(--bg-color)] pt-24 pb-32 px-6 md:px-16 lg:px-32">
            <header className="mb-16">
                <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--accent-color)] mb-4">
                    <Sparkles size={14} /> {t('kenyanHeritage')}
                </div>
                <h1 className="text-5xl md:text-7xl font-serif italic mb-4 tracking-tighter leading-none">Smart <span className="text-[var(--accent-color)]">Design.</span></h1>
                <p className="text-sm opacity-40 font-serif italic max-w-sm">Designing cocktails with local Kenyan spirits and botanical profiles.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {suggestions.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-10 border-white/10 bg-white/[0.02] flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h3 className="text-3xl font-serif italic mb-2 tracking-tight">{item.name}</h3>
                                    <p className="text-[10px] font-bold opacity-30 uppercase tracking-[0.2em]">{item.reason}</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-serif italic text-[var(--accent-color)]">{item.match}%</div>
                                    <div className="text-[8px] font-bold opacity-20 uppercase tracking-widest">Logic Match</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                                <div className="space-y-1">
                                    <span className="text-[7px] font-bold uppercase tracking-widest opacity-30 block">Skill Rank</span>
                                    <span className="text-xs font-serif italic">{item.difficulty}</span>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-[7px] font-bold uppercase tracking-widest opacity-30 block">Potency</span>
                                    <div className="flex gap-1 h-3 items-end">
                                        {[...Array(10)].map((_, idx) => (
                                            <div key={idx} className={`w-1 rounded-full ${idx < item.strength ? 'bg-[var(--accent-color)] h-full' : 'bg-white/5 h-1/2'}`} />
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-1 col-span-2">
                                    <span className="text-[7px] font-bold uppercase tracking-widest opacity-30 block">Stock Integrity</span>
                                    <div className="flex items-center gap-2">
                                        {item.missing === 0 ? (
                                            <span className="text-[9px] font-bold text-green-500 flex items-center gap-1"><CheckCircle2 size={12} /> Ready to Mix</span>
                                        ) : (
                                            <span className="text-[9px] font-bold text-amber-500 flex items-center gap-1"><AlertCircle size={12} /> {item.missingItem} Required</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6 mb-12">
                                <h4 className="text-[8px] font-bold uppercase tracking-[0.4em] opacity-30 flex items-center gap-2"><Radar size={12} /> Flavor Radar</h4>
                                <div className="grid grid-cols-4 gap-4">
                                    {Object.entries(item.balance).map(([key, val]) => (
                                        <div key={key} className="text-center">
                                            <div className="text-lg font-serif italic leading-none mb-1">{val}/10</div>
                                            <div className="text-[7px] font-bold uppercase tracking-widest opacity-20">{key}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => loadIntoStudio(item.recipe)}
                            className="w-full h-16 rounded-[24px] border border-[var(--accent-color)]/20 text-[var(--accent-color)] text-[10px] font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-[var(--accent-color)] hover:text-black transition-all group"
                        >
                            Design in Studio <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </motion.div>
                ))}
            </div>

            {/* UPSELL SECTION */}
            <div className="mt-20 glass-card p-12 bg-gradient-to-r from-[var(--accent-color)]/5 to-transparent border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="max-w-md">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--accent-color)] mb-4 flex items-center gap-2"><TrendingUp size={14} /> Emerging Trends</h4>
                    <h3 className="text-3xl font-serif italic mb-2 tracking-tight">Expand your horizon.</h3>
                    <p className="text-sm opacity-40 font-serif italic leading-relaxed">Based on global hospitality data, <span className="text-white">Aromatic Bitters</span> are trending in your region. Add them to your bar for 14 new recipes.</p>
                </div>
                <button className="h-16 px-12 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-white/10 transition-all">Explore Trends</button>
            </div>
        </div>
    );
};

export default SmartSuggestions;
