import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Database, ShieldCheck, Zap } from 'lucide-react';

const Developer: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-6 max-w-lg mx-auto w-full"
        >
            <header className="mt-12 mb-8">
                <h1 className="text-3xl font-serif">Developer Console</h1>
                <p className="text-sm opacity-50 mt-1">System status and debug information.</p>
            </header>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="glass-card p-6 border-l-4 border-green-500">
                    <Database size={20} className="text-green-500 mb-2" />
                    <h5 className="font-bold text-xs uppercase tracking-widest">Database</h5>
                    <p className="text-lg font-serif">Connected</p>
                </div>
                <div className="glass-card p-6 border-l-4 border-blue-500">
                    <Zap size={20} className="text-blue-500 mb-2" />
                    <h5 className="font-bold text-xs uppercase tracking-widest">Latency</h5>
                    <p className="text-lg font-serif">24ms</p>
                </div>
            </div>

            <section className="space-y-6">
                <h4 className="font-serif text-lg">System Logs</h4>
                <div className="bg-black/90 text-green-400 p-6 rounded-3xl font-mono text-xs overflow-x-auto shadow-2xl">
                    <div className="flex gap-2 mb-1">
                        <span className="opacity-40">[08:52:14]</span>
                        <span className="text-blue-400">INFO</span>
                        <span>Initializing P3L Cocktails Core...</span>
                    </div>
                    <div className="flex gap-2 mb-1">
                        <span className="opacity-40">[08:52:15]</span>
                        <span className="text-yellow-400">WARN</span>
                        <span>API Rate Limit Cache nearly full</span>
                    </div>
                    <div className="flex gap-2 mb-1">
                        <span className="opacity-40">[08:52:16]</span>
                        <span className="text-green-400">SUCCESS</span>
                        <span>Handshake with TheCocktailDB completed</span>
                    </div>
                    <div className="flex gap-2 mb-1 text-white/20">
                        <span>&gt; Listening on port 8000 (Backend)</span>
                    </div>
                    <div className="flex gap-2 mb-1 text-white/20">
                        <span>&gt; Vite HMR enabled</span>
                    </div>
                    <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="inline-block w-2 h-4 bg-green-400 align-middle ml-1"
                    />
                </div>

                <div className="glass-card p-6">
                    <h4 className="font-serif mb-4 flex items-center gap-2">
                        <ShieldCheck size={20} className="text-[var(--accent-color)]" />
                        Security Context
                    </h4>
                    <div className="space-y-3">
                        <div className="flex justify-between text-xs">
                            <span className="opacity-60">JWT Authorization</span>
                            <span className="text-[var(--accent-color)] font-bold">ACTIVE</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="opacity-60">CORS Policy</span>
                            <span className="text-blue-500 font-bold">STRICT</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="opacity-60">Encryption</span>
                            <span className="opacity-100">AES-256-GCM</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mt-12 flex items-center justify-center gap-2 opacity-10">
                <Terminal size={14} />
                <span className="text-[10px] font-bold uppercase tracking-[0.5em]">Terminal Active</span>
            </div>
        </motion.div>
    );
};

export default Developer;
