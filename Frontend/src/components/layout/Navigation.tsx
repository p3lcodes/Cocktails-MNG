import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    Plus,
    User,
    LayoutDashboard,
    Beaker,
    Book,
    X,
    Trophy,
    Sun,
    Moon,
    ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

import { useAuth } from '../../context/AuthContext';

const Navigation: React.FC = () => {
    const { user } = useAuth();
    const { t, language, setLanguage } = useLanguage();
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();
    const navigate = useNavigate();
    const [showQuickActions, setShowQuickActions] = useState(false);

    const navItems = [
        { name: 'Home', path: '/home', icon: LayoutDashboard },
        { name: t('discover'), path: '/discover', icon: Sun },
        { name: 'Training', path: '/training', icon: Trophy },
        { name: t('create'), path: '/create', icon: Beaker },
        { name: t('collections'), path: '/collections', icon: Book },
    ];

    // Only add Admin to nav if user is an Admin
    if (user?.role === 'Admin') {
        navItems.push({ name: 'Admin', path: '/admin', icon: ShieldCheck });
    }

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'fr' : 'en');
    };

    const handleAction = (path: string) => {
        setShowQuickActions(false);
        navigate(path);
    };

    return (
        <>
            {/* Desktop Top Nav - Professional Slim */}
            <nav className="fixed top-0 left-0 right-0 h-20 items-center justify-between px-16 lg:px-32 z-[100] hidden md:flex backdrop-blur-3xl bg-[var(--nav-bg)] border-b border-white/5">
                <div className="flex items-center gap-6 cursor-pointer" onClick={() => navigate('/home')}>
                    <h1 className="text-xl font-serif tracking-tighter uppercase font-light">
                        P3L <span className="text-[var(--accent-color)]">Mixology</span>
                    </h1>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                        <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[8px] font-bold uppercase tracking-widest text-green-500/60">P3L Connected</span>
                    </div>
                </div>

                <div className="flex items-center gap-10">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `text-[9px] font-bold uppercase tracking-[0.3em] transition-all relative py-2 ${isActive
                                    ? 'text-[var(--accent-color)]'
                                    : 'text-[var(--text-primary)]/20 hover:text-[var(--text-primary)]/60'
                                }`
                            }
                        >
                            {item.name}
                            {location.pathname === item.path && (
                                <motion.div layoutId="navUnderline" className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[var(--accent-color)]" />
                            )}
                        </NavLink>
                    ))}
                </div>

                <div className="flex items-center gap-6">
                    <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-[var(--text-primary)]/5 transition-all text-[var(--text-primary)] opacity-40 hover:opacity-100">
                        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                    </button>
                    <button onClick={toggleLanguage} className="text-[9px] font-bold uppercase tracking-widest opacity-30 hover:opacity-100 text-[var(--text-primary)]">{language.toUpperCase()}</button>
                    <div className="w-10 h-10 rounded-full border border-[var(--text-primary)]/10 flex items-center justify-center bg-[var(--text-primary)]/5 text-[var(--accent-color)] cursor-pointer hover:bg-[var(--text-primary)]/10 transition-all" onClick={() => navigate('/profile')}>
                        <User size={16} />
                    </div>
                </div>
            </nav>

            {/* Mobile Bottom Nav - Professional Bottom Tab */}
            <nav className="fixed bottom-0 left-0 right-0 h-20 glass-card rounded-t-[32px] rounded-b-none border-x-0 border-b-0 backdrop-blur-3xl bg-[var(--bg-color)]/90 flex justify-around items-center px-4 pb-2 z-[90] md:hidden">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-[var(--accent-color)]' : 'text-[var(--text-primary)] opacity-40'}`
                        }
                    >
                        <item.icon size={18} strokeWidth={1.5} />
                        <span className="text-[8px] font-bold uppercase tracking-widest">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Quick Action FAB - Gold Standard */}
            <div className="fixed bottom-24 right-6 md:bottom-12 md:right-12 z-[100]">
                <AnimatePresence>
                    {showQuickActions && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="absolute bottom-20 right-0 w-60 glass-card p-4 shadow-[var(--shadow)] border border-[var(--text-primary)]/10"
                        >
                            <div className="space-y-2">
                                <button
                                    onClick={() => handleAction('/training')}
                                    className="w-full h-14 px-5 rounded-[20px] hover:bg-[var(--accent-color)] hover:text-black transition-all flex items-center gap-4 group text-[var(--text-primary)]"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[var(--text-primary)]/5 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                                        <Trophy size={18} />
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Start Training</span>
                                </button>
                                <button
                                    onClick={() => handleAction('/create')}
                                    className="w-full h-14 px-5 rounded-[20px] hover:bg-[var(--accent-color)] hover:text-black transition-all flex items-center gap-4 group text-[var(--text-primary)]"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[var(--text-primary)]/5 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                                        <Beaker size={18} />
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest">{t('create')}</span>
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowQuickActions(!showQuickActions)}
                    className="w-16 h-16 rounded-full bg-[var(--accent-color)] text-black shadow-[var(--glow)] flex items-center justify-center relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-[var(--text-primary)]/20 translate-y-20 group-hover:translate-y-0 transition-transform duration-500" />
                    <AnimatePresence mode="wait">
                        {showQuickActions ? (
                            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} className="relative z-10">
                                <X size={24} />
                            </motion.div>
                        ) : (
                            <motion.div key="plus" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="relative z-10">
                                <Plus size={24} strokeWidth={2.5} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>
        </>
    );
};

export default Navigation;
