import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Mail, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { P3L_SDK } from '../services/p3l-sdk';

interface LoginProps {
    onLogin: (userData: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [ssoAuthenticating, setSsoAuthenticating] = useState(false);

    useEffect(() => {
        const handleSSO = async () => {
            const params = new URLSearchParams(window.location.search);
            const ticket = params.get('p3l_sso_ticket');
            const portalApi = params.get('p3l_api') || import.meta.env.VITE_P3L_API_URL;

            if (ticket && portalApi) {
                setSsoAuthenticating(true);
                try {
                    const result = await P3L_SDK.validateSSO(ticket, portalApi);
                    if (result.valid) {
                        onLogin({
                            name: result.tester || result.user?.name || 'Authorized User',
                            role: result.role || 'Tester',
                            email: result.email || '',
                            token: result.token
                        });
                        // Clear URL params
                        window.history.replaceState({}, document.title, window.location.pathname);
                    } else {
                        setError(result.message || 'SSO Validation failed');
                    }
                } catch (err) {
                    setError('Gateway communication error');
                } finally {
                    setSsoAuthenticating(false);
                }
            }
        };
        handleSSO();
    }, [onLogin]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const backendUrl = 'http://localhost:8000/api/index.php';
            const result = await P3L_SDK.login(backendUrl, { email, password });

            if (result.status === 'success') {
                onLogin(result.user);
            } else {
                setError(result.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Unable to reach the authentication node.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-color)] px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md p-10 rounded-3xl border border-white/5 bg-white/[0.02] space-y-10"
            >
                <header className="space-y-4 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-[var(--accent-color)]/10 flex items-center justify-center mx-auto text-[var(--accent-color)]">
                        <Shield size={32} />
                    </div>
                    <div className="space-y-1">
                        <h2 className="text-4xl font-serif">Governance</h2>
                        <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-30">P3L Authorized Access</p>
                    </div>
                </header>

                <AnimatePresence mode="wait">
                    {ssoAuthenticating ? (
                        <motion.div
                            key="sso"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="py-10 text-center space-y-4"
                        >
                            <Loader2 size={24} className="animate-spin mx-auto text-[var(--accent-color)]" />
                            <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Connecting to P3L Gateway...</p>
                        </motion.div>
                    ) : (
                        <motion.form
                            key="form"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="relative group">
                                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-100 transition-opacity" size={16} />
                                    <input
                                        required
                                        type="email"
                                        placeholder="Identity Email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        className="w-full h-16 pl-16 pr-6 rounded-2xl bg-white/[0.03] border border-white/5 outline-none focus:border-[var(--accent-color)]/30 transition-all font-sans text-sm"
                                    />
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 opacity-20 group-focus-within:opacity-100 transition-opacity" size={16} />
                                    <input
                                        required
                                        type="password"
                                        placeholder="Secure Pin"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        className="w-full h-16 pl-16 pr-6 rounded-2xl bg-white/[0.03] border border-white/5 outline-none focus:border-[var(--accent-color)]/30 transition-all font-sans text-sm"
                                    />
                                </div>
                            </div>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-4 rounded-xl bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-3"
                                >
                                    <AlertCircle size={14} /> {error}
                                </motion.div>
                            )}

                            <button
                                disabled={loading}
                                className="w-full h-16 rounded-2xl bg-[var(--text-primary)] text-[var(--bg-color)] font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-[var(--accent-color)] hover:text-black transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={16} className="animate-spin" /> Verifying...
                                    </>
                                ) : (
                                    <>
                                        Authorized Login <ArrowRight size={14} />
                                    </>
                                )}
                            </button>
                        </motion.form>
                    )}
                </AnimatePresence>

                <footer className="text-center invisible group-hover:visible">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-10">
                        Secure Authentication Protocol v4.2
                    </p>
                </footer>
            </motion.div>
        </div>
    );
};

export default Login;
