import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    X,
    ChevronRight,
    Info,
    AlertTriangle,
    Star,
    ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Technique {
    id: string;
    name: string;
    description: string;
    level: 'Basic' | 'Advanced' | 'Master';
    tips: string[];
    mistakes: string[];
    videoUrl?: string; // Placeholder
}

const Techniques: React.FC = () => {
    const { t } = useLanguage();
    const [selectedTechnique, setSelectedTechnique] = useState<Technique | null>(null);

    const TECHNIQUES: Technique[] = [
        {
            id: '1',
            name: 'The Professional Shake',
            level: 'Basic',
            description: 'The foundation of oxygenating and chilling citrus-heavy drinks.',
            tips: [
                'Ensure the tin is ice-cold before sealing.',
                'Large cubes provide the best aeration without over-dilation.',
                'The rhythm should be rhythmic and aggressive.'
            ],
            mistakes: [
                'Short-shaking (under 10 seconds).',
                'Not sealing the tin correctly.',
                'Over-diluting by using small/wet ice.'
            ]
        },
        {
            id: '2',
            name: 'Controlled Stirring',
            level: 'Basic',
            description: 'For spirits-forward drinks where clarity and texture are paramount.',
            tips: [
                'Keep the back of the spoon against the glass.',
                'Speed is less important than consistency.',
                'Stir until the mixing vessel is frosted.'
            ],
            mistakes: [
                'Clinking the spoon against the glass (ruins texture).',
                'Stirring too fast (introduces air bubbles).'
            ]
        },
        {
            id: '3',
            name: 'Layering & Pousse-Cafe',
            level: 'Advanced',
            description: 'The art of density-based spirit stacking.',
            tips: [
                'Pour over the back of a bar spoon.',
                'Start with the densest (highest sugar) liquid.'
            ],
            mistakes: [
                'Pouring too quickly.',
                'Using spirits with similar densities without testing.'
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-[var(--bg-color)] pt-24 pb-32 px-6 md:px-16 lg:px-32">
            <header className="mb-16">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--accent-color)] mb-4">Educational Library</h4>
                <h1 className="text-5xl md:text-7xl font-serif italic mb-4 tracking-tighter leading-none">The <span className="text-[var(--accent-color)]">Technique Archive.</span></h1>
                <p className="text-sm opacity-40 font-serif italic max-w-sm">A master-class documentation on physical mixology execution.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {TECHNIQUES.map((tech) => (
                    <motion.div
                        key={tech.id}
                        onClick={() => setSelectedTechnique(tech)}
                        className="glass-card group cursor-pointer relative overflow-hidden h-[400px] border-white/5 bg-[var(--card-color)]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                        <div className="absolute top-6 left-6">
                            <span className="text-[8px] font-bold uppercase tracking-widest text-[var(--accent-color)] border border-[var(--accent-color)]/30 px-3 py-1 rounded-full">{tech.level}</span>
                        </div>
                        <div className="absolute bottom-8 left-8 right-8">
                            <h3 className="text-2xl font-serif italic mb-2 tracking-tight">{tech.name}</h3>
                            <p className="text-xs opacity-50 italic font-serif line-clamp-2 mb-6">{tech.description}</p>
                            <div className="flex items-center gap-2 group-hover:gap-4 transition-all">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-color)]">Study Technique</span>
                                <ArrowRight size={14} className="text-[var(--accent-color)]" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* TECHNIQUE DETAIL MODAL */}
            <AnimatePresence>
                {selectedTechnique && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-4">
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="w-full max-w-4xl glass-card border-white/10 bg-[var(--bg-color)] overflow-hidden flex flex-col md:flex-row relative"
                        >
                            <button onClick={() => setSelectedTechnique(null)} className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors z-20"><X size={24} /></button>

                            {/* Visual/Video Side */}
                            <div className="md:w-1/2 aspect-video md:aspect-auto bg-black flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent-color)]/10 to-transparent" />
                                <div className="w-20 h-20 rounded-full bg-[var(--accent-color)] text-black flex items-center justify-center shadow-[0_0_40px_rgba(197,160,89,0.4)] cursor-pointer hover:scale-105 transition-all">
                                    <Play fill="currentColor" size={24} />
                                </div>
                                <span className="absolute bottom-8 text-[9px] font-bold uppercase tracking-[0.3em] opacity-30">Video Tutorial Coming Soon</span>
                            </div>

                            {/* Info Side */}
                            <div className="flex-1 p-12 overflow-y-auto max-h-[90vh] scrollbar-hide">
                                <div className="mb-10">
                                    <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--accent-color)] mb-3">{selectedTechnique.level} Level Mastery</h4>
                                    <h2 className="text-4xl font-serif italic mb-4 tracking-tight">{selectedTechnique.name}</h2>
                                    <p className="font-serif italic text-lg opacity-40 leading-relaxed">{selectedTechnique.description}</p>
                                </div>

                                <div className="space-y-12">
                                    <section>
                                        <h5 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest mb-6"><Star size={14} className="text-[var(--accent-color)]" /> Key Principles</h5>
                                        <ul className="space-y-4">
                                            {selectedTechnique.tips.map((tip, i) => (
                                                <li key={i} className="flex gap-4 text-sm font-serif italic opacity-60">
                                                    <span className="text-[var(--accent-color)] font-sans font-bold">0{i + 1}</span>
                                                    {tip}
                                                </li>
                                            ))}
                                        </ul>
                                    </section>

                                    <section className="p-8 bg-red-500/5 rounded-3xl border border-red-500/10">
                                        <h5 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest mb-6 text-red-500"><AlertTriangle size={14} /> Critical Mistakes</h5>
                                        <ul className="space-y-3">
                                            {selectedTechnique.mistakes.map((mistake, i) => (
                                                <li key={i} className="text-xs font-serif italic opacity-40 flex items-start gap-3">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500/30 mt-1" />
                                                    {mistake}
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Techniques;
