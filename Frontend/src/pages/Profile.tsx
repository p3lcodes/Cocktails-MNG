import React from 'react';
import { motion } from 'framer-motion';
import {
    Settings,
    Award,
    Clock,
    PieChart,
    BarChart3,
    ArrowRight,
    LogOut,
    Shield,
    Share2
} from 'lucide-react';
import { useMixologyStore } from '../store/mixologyStore';
import { useTheme } from '../context/ThemeContext';

interface ProfileProps {
    user: {
        role: string;
        name: string;
    };
    onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
    const { savedCocktails } = useMixologyStore();
    const { theme } = useTheme();

    const stats = [
        { label: 'Formulas Created', value: savedCocktails.length, icon: Award },
        { label: 'Active Collections', value: '4', icon: PieChart },
        { label: 'Primary Spirit', value: 'Gin', icon: BarChart3 },
        { label: 'Flavor Profile', value: 'Herbal', icon: Clock },
    ];

    const recentActivity = [...savedCocktails].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

    const handleShareProfile = () => {
        const name = user.name.split('@')[0];
        const text = `Check out ${name}'s mixology profile on P3L Bar! ${savedCocktails.length} formulas created.`;
        if (navigator.share) {
            navigator.share({
                title: 'P3L Bar Profile',
                text: text,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(`${text} ${window.location.href}`);
            alert('Profile link copied to clipboard');
        }
    };

    return (
        <div className={`min-h-screen pt-32 pb-20 px-6 lg:px-64 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#fafafa] text-black'}`}>
            <header className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                <div className="flex gap-10 items-center">
                    <div className="w-24 h-24 rounded-3xl bg-white/[0.02] border border-white/10 flex items-center justify-center relative group overflow-hidden">
                        <div className="absolute inset-0 bg-[var(--accent-color)] opacity-0 group-hover:opacity-10 transition-opacity" />
                        <span className="text-4xl font-serif text-[var(--accent-color)]">{user.name.charAt(0).toUpperCase()}</span>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <h1 className="text-5xl font-serif tracking-tighter leading-tight">{user.name.split('@')[0]}</h1>
                            <div className="px-3 py-1 rounded-full bg-[var(--accent-color)]/10 border border-[var(--accent-color)]/20 text-[8px] font-bold uppercase tracking-widest text-[var(--accent-color)]">
                                {user.role}
                            </div>
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-30">Certified Mixologist • P3L Governance</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={handleShareProfile}
                        className="h-14 px-8 rounded-xl border border-white/10 hover:border-white/20 transition-all text-[9px] font-bold uppercase tracking-widest flex items-center gap-3"
                    >
                        <Share2 size={16} className="opacity-40" /> Share Identity
                    </button>
                    <button className="h-14 w-14 rounded-xl border border-white/10 hover:border-white/20 transition-all flex items-center justify-center">
                        <Settings size={18} className="opacity-40" />
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`p-8 rounded-[40px] border border-current/5 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white shadow-xl shadow-black/5'}`}
                    >
                        <stat.icon size={20} className="mb-6 opacity-20" />
                        <div className="text-4xl font-serif italic mb-1">{stat.value}</div>
                        <div className="text-[9px] font-bold uppercase tracking-widest opacity-30">{stat.label}</div>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-[1fr,400px] gap-16">
                <section className="space-y-12">
                    <div className="flex justify-between items-center px-4">
                        <h3 className="text-[12px] font-bold uppercase tracking-[0.3em] opacity-30">Recent Formulations</h3>
                        <button className="text-[9px] font-bold uppercase tracking-widest flex items-center gap-2 opacity-40 hover:opacity-100 hover:text-[#c5a059] transition-all">
                            View All <ArrowRight size={14} />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {recentActivity.map((cocktail, idx) => (
                            <motion.div
                                key={cocktail.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + (idx * 0.1) }}
                                className={`p-6 rounded-[32px] border border-current/5 flex items-center justify-between group cursor-pointer ${theme === 'dark' ? 'hover:bg-[#0f0f0f]' : 'hover:bg-white shadow-sm hover:shadow-xl shadow-black/5'} transition-all`}
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 rounded-2xl bg-current/5 flex items-center justify-center text-[10px] font-serif italic opacity-40">
                                        0{idx + 1}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xl font-serif italic leading-tight">{cocktail.name}</span>
                                        <span className="text-[8px] font-bold uppercase tracking-widest opacity-30">{cocktail.baseSpirit} • {new Date(cocktail.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="text-lg font-serif italic text-[#c5a059] opacity-0 group-hover:opacity-100 transition-opacity">View Build</span>
                                    <div className={`px-4 py-1.5 rounded-full text-[7px] font-bold uppercase tracking-widest ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'} opacity-40 group-hover:bg-[#c5a059] group-hover:text-black group-hover:opacity-100 transition-all`}>
                                        {cocktail.abv}%
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                        {recentActivity.length === 0 && (
                            <div className="py-20 text-center border border-dashed border-current/10 rounded-[40px] opacity-20">
                                <p className="text-[10px] uppercase font-bold tracking-[0.6em]">No recent activity discovered</p>
                            </div>
                        )}
                        {/* System Governance Section */}
                        <section className="mt-32 p-12 rounded-[40px] border border-white/5 bg-white/[0.01] space-y-12">
                            <div className="flex items-center gap-6">
                                <div className="w-12 h-[1px] bg-[var(--accent-color)] opacity-30" />
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40 text-[var(--accent-color)] outline-none">System Integrity & Governance</h3>
                            </div>

                            <div className="grid md:grid-cols-3 gap-12">
                                <div className="space-y-4">
                                    <div className="text-2xl font-serif italic">SSO Validated.</div>
                                    <p className="text-[10px] font-sans opacity-30 leading-relaxed uppercase tracking-widest">
                                        Your identity is cryptographically linked to the P3L Portal. Seamless cross-project transit is active.
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    <div className="text-2xl font-serif italic">Tier IV Encryption.</div>
                                    <p className="text-[10px] font-sans opacity-30 leading-relaxed uppercase tracking-widest">
                                        Local formulations are hashed with SHA-256 before synchronization with the Back-Bar repository.
                                    </p>
                                </div>
                                <div className="space-y-4 opacity-20">
                                    <div className="text-2xl font-serif italic">Developer Mode.</div>
                                    <p className="text-[10px] font-sans opacity-30 leading-relaxed uppercase tracking-widest">
                                        System-level overrides and raw protocol access are currently restricted to Lead Developers only.
                                    </p>
                                </div>
                            </div>

                            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row gap-6">
                                <button className="h-16 px-10 rounded-2xl bg-white text-black text-[9px] font-bold uppercase tracking-widest hover:bg-[var(--accent-color)] transition-all">
                                    Refresh Session Tokens
                                </button>
                                <button className="h-16 px-10 rounded-2xl border border-white/10 hover:border-white/20 transition-all text-[9px] font-bold uppercase tracking-widest">
                                    Download Security Audit
                                </button>
                            </div>
                        </section>
                    </div>
                </section>

                <aside className="space-y-12">
                    <h3 className="text-[12px] font-bold uppercase tracking-[0.3em] opacity-30 px-4">System Console</h3>
                    <div className={`p-10 rounded-[48px] border border-current/5 space-y-8 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white shadow-xl shadow-black/5'}`}>
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-40">Account Governance</h4>
                            <div className="space-y-4">
                                <button
                                    onClick={() => window.location.href = '/admin'}
                                    className="w-full h-14 px-6 rounded-2xl bg-current/5 hover:bg-current/10 transition-colors flex items-center gap-4 text-[9px] font-bold uppercase tracking-widest"
                                >
                                    <Shield size={16} /> Admin Governance
                                </button>
                                <button
                                    onClick={onLogout}
                                    className="w-full h-14 px-6 rounded-2xl bg-red-500/5 hover:bg-red-500/10 text-red-500 transition-colors flex items-center gap-4 text-[9px] font-bold uppercase tracking-widest"
                                >
                                    <LogOut size={16} /> Decouple Session
                                </button>
                            </div>
                        </div>
                        <div className="pt-8 border-t border-current/5 space-y-4">
                            <p className="text-[8px] opacity-20 uppercase tracking-[0.3em] leading-loose">
                                Your artisanal footprint is private. Data is stored locally and synchronized with the master database.
                            </p>
                            <p className="text-[8px] opacity-20 uppercase tracking-[0.3em]">
                                Architecture Version 2.4.0
                            </p>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Profile;
