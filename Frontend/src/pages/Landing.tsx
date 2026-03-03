import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Wine, Book, Beaker } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';

interface LandingProps {
    user: {
        role: string;
        name: string;
    };
}

const Landing: React.FC<LandingProps> = ({ user }) => {
    const { t } = useLanguage();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[var(--bg-color)] px-6 md:px-16 lg:px-32 flex items-center justify-center">
            <div className="w-full max-w-7xl grid md:grid-cols-2 gap-16 lg:gap-32 items-center">
                <div className="space-y-12">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-[0.5em] text-[var(--accent-color)]"
                    >
                        <div className="w-12 h-[1px] bg-current opacity-30" />
                        {t('hospitalityEdition')}
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-8xl lg:text-9xl font-serif tracking-tighter leading-none"
                    >
                        Welcome, <br />
                        <span className="text-[var(--accent-color)] italic">
                            {user.name.split('@')[0].charAt(0).toUpperCase() + user.name.split('@')[0].slice(1)}.
                        </span>
                    </motion.h1>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        onClick={() => navigate('/discover')}
                        className="h-16 px-10 rounded-2xl bg-[var(--accent-color)] text-black text-[10px] sm:text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-4 group"
                    >
                        Get Started on your cocktails
                        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </motion.button>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="relative aspect-[4/5] rounded-[40px] overflow-hidden border border-white/5 bg-white/[0.02] shadow-2xl shadow-black/50 hidden md:block"
                >
                    <img
                        src="https://www.thecocktaildb.com/images/media/drink/vrwquq1478252802.jpg"
                        alt="Signature Cocktail hero"
                        className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-10 left-10">
                        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-[var(--accent-color)] mb-2">
                            <Wine size={14} /> Signature Archive
                        </div>
                        <h3 className="text-3xl font-serif italic text-white">Old Fashioned.</h3>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Landing;
