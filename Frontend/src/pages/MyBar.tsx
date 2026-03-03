import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Trash2,
    AlertTriangle,
    Search,
    ChevronRight,
    ArrowUpRight,
    Wine
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Ingredient {
    id: string;
    name: string;
    quantity: number; // in ml or units
    unit: string;
    image: string;
    lowStock: boolean;
}

const MyBar: React.FC = () => {
    const { t } = useLanguage();
    const [ingredients] = useState<Ingredient[]>([
        { id: '1', name: 'Tanqueray Gin', quantity: 450, unit: 'ml', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=100', lowStock: true },
        { id: '2', name: 'Sweet Vermouth', quantity: 720, unit: 'ml', image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?w=100', lowStock: false },
        { id: '3', name: 'Campari', quantity: 200, unit: 'ml', image: 'https://images.unsplash.com/photo-1595034313233-0b0475b83984?w=100', lowStock: false },
        { id: '4', name: 'Angostura Bitters', quantity: 100, unit: 'ml', image: 'https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?w=100', lowStock: false },
        { id: '5', name: 'Fresh Lime', quantity: 4, unit: 'units', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=100', lowStock: true },
    ]);

    return (
        <div className="min-h-screen bg-[var(--bg-color)] pt-32 pb-32 px-6 md:px-16 lg:px-32 flex flex-col transition-colors duration-500">
            <header className="mb-20 space-y-16">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.4em] opacity-30">
                            <div className="w-8 h-[1px] bg-[var(--accent-color)]" />
                            Inventory Management
                        </div>
                        <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-none">The Back-Bar.</h1>
                        <p className="text-sm font-sans opacity-40 max-w-sm leading-relaxed">
                            A centralized repository for professional spirit management. Monitor your assets with precision metrics and predictive stock analysis.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <button className="h-16 px-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all text-[9px] font-bold uppercase tracking-widest flex items-center gap-3">
                            <Plus size={16} /> New Asset
                        </button>
                        <button className="h-16 px-10 rounded-2xl bg-white text-black text-[9px] font-bold uppercase tracking-widest hover:bg-[var(--accent-color)] transition-all flex items-center gap-3">
                            Scan Bottle
                        </button>
                    </div>
                </div>
            </header>

            {/* QUICK STATS */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {[
                    { label: 'Total Spirits', value: '42' },
                    { label: 'Low Stock Alerts', value: '03', highlight: true },
                    { label: 'Open Bottle Cost', value: '$1,240' },
                    { label: 'Craftable Menu', value: '18 Drinks' }
                ].map((stat, i) => (
                    <div key={i} className="glass-card p-6 flex flex-col gap-1 border-white/5 bg-white/[0.02]">
                        <span className="text-[8px] font-bold uppercase tracking-widest opacity-40">{stat.label}</span>
                        <div className={`text-3xl font-serif italic ${stat.highlight ? 'text-red-500' : ''}`}>{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* INVENTORY GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ingredients.map((item) => (
                    <motion.div
                        key={item.id}
                        whileHover={{ y: -5 }}
                        className="glass-card p-6 border-white/5 flex gap-6 relative overflow-hidden group"
                    >
                        {item.lowStock && (
                            <div className="absolute top-0 right-0 p-3 bg-red-500/10 text-red-500 border-b border-l border-red-500/20 rounded-bl-2xl">
                                <AlertTriangle size={14} />
                            </div>
                        )}
                        <div className="w-20 h-24 bg-white/5 rounded-2xl flex items-center justify-center p-4 grayscale group-hover:grayscale-0 transition-all">
                            <img src={item.image} className="w-full h-full object-contain" alt={item.name} />
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-1">
                            <div>
                                <h3 className="text-xl font-serif italic mb-1 leading-tight">{item.name}</h3>
                                <div className="flex items-center gap-2">
                                    <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[var(--accent-color)]/40" style={{ width: `${(item.quantity / 750) * 100}%` }} />
                                    </div>
                                    <span className="text-[9px] font-bold opacity-30">{item.quantity}{item.unit}</span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <button className="text-[8px] font-bold uppercase tracking-[0.2em] opacity-30 hover:opacity-100 transition-opacity flex items-center gap-1 group-hover:text-[var(--accent-color)]">View History <ArrowUpRight size={10} /></button>
                                <button className="p-2 text-red-500/20 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MyBar;
