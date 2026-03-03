import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity,
    Server,
    Database,
    Settings,
    AlertCircle,
    CheckCircle2,
    RefreshCw,
    UserPlus,
    DollarSign,
    Zap,
    X,
    Workflow,
    Lock,
    Loader2,
    Trash2,
    Mail,
    Shield
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useMixologyStore } from '../store/mixologyStore';
import { backendApi } from '../services/api';

const Admin: React.FC = () => {
    const { theme } = useTheme();
    const { savedCocktails } = useMixologyStore();
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [showAddUser, setShowAddUser] = useState(false);

    // System Data State
    const [users, setUsers] = useState<any[]>([]);
    const [loadingUsers, setLoadingUsers] = useState(true);

    // User Form State
    const [userForm, setUserForm] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Client User'
    });
    const [provisioning, setProvisioning] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const coreMetrics = [
        { label: 'Total Formulations', value: savedCocktails.length, trend: '+12%', icon: Database },
        { label: 'Total App Revenue', value: 'KSh 2,670', trend: '+18%', icon: DollarSign, color: '#22c55e' },
        { label: 'Cost per Prompt', value: 'KSh 0.32', trend: '-5%', icon: Zap, color: '#ef4444' },
        { label: 'System Memory', value: '1.2 GB', trend: 'Stable', icon: Activity },
    ];

    const [logs, setLogs] = useState([
        { id: 1, type: 'info', msg: 'Syncing global cocktail repertoire...', time: '2m ago' },
        { id: 2, type: 'success', msg: 'Database migration successful', time: '14m ago' },
        { id: 3, type: 'warning', msg: 'High latency detected in regional node', time: '45m ago' },
        { id: 4, type: 'info', msg: 'New admin seat authorized for JoseTech Cloud', time: '1h ago' },
    ]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoadingUsers(true);
        try {
            const response = await backendApi.get('/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setLoadingUsers(false);
        }
    };

    const refreshSystem = () => {
        setIsRefreshing(true);
        fetchUsers();
        setTimeout(() => setIsRefreshing(false), 1500);
    };

    const handleProvision = async (e: React.FormEvent) => {
        e.preventDefault();
        setProvisioning(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await backendApi.post('/users', userForm);
            if (response.data.status === 'success') {
                setMessage({ type: 'success', text: response.data.message });
                setLogs(prev => [{
                    id: Date.now(),
                    type: 'success',
                    msg: `Node provisioned: ${userForm.name} (${userForm.role})`,
                    time: 'Just now'
                }, ...prev]);

                fetchUsers(); // Refresh user list

                // Reset form after 2 seconds
                setTimeout(() => {
                    setShowAddUser(false);
                    setUserForm({ name: '', email: '', password: '', role: 'Client User' });
                    setMessage({ type: '', text: '' });
                }, 2000);
            } else {
                setMessage({ type: 'error', text: response.data.message });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Gateway timeout. Unable to sync with database.' });
        } finally {
            setProvisioning(false);
        }
    };

    return (
        <div className={`min-h-screen pt-24 pb-20 px-6 lg:px-32 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#fafafa] text-black'}`}>
            <header className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.5em] text-[#c5a059]">
                        <Settings size={14} /> System Governance
                    </div>
                    <h1 className="text-6xl font-serif italic tracking-tighter leading-none text-[var(--accent-color)]">Admin Hub</h1>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => setShowAddUser(true)}
                        className="flex items-center gap-3 px-8 py-4 rounded-full border border-current/10 hover:bg-current/5 text-[10px] font-bold uppercase tracking-widest transition-all"
                    >
                        <UserPlus size={16} /> Add App User
                    </button>
                    <button
                        onClick={refreshSystem}
                        disabled={isRefreshing}
                        className={`flex items-center gap-3 px-8 py-4 rounded-full bg-current text-[var(--bg-color)] text-[10px] font-bold uppercase tracking-widest transition-all ${isRefreshing ? 'opacity-50' : 'hover:scale-105 active:scale-95 shadow-2xl'}`}
                    >
                        <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
                        {isRefreshing ? 'Synchronizing' : 'Synchronize Node'}
                    </button>
                </div>
            </header>

            {/* Core Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <StatusItem label="API Deployment" status="Operational" icon={Server} isOk={true} />
                <StatusItem label="Database Connectivity" status="Direct" icon={Database} isOk={true} />
                <StatusItem label="Security Tier" status="Enterprise SSO" icon={Shield} isOk={true} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                {coreMetrics.map((metric, idx) => (
                    <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="p-10 rounded-3xl border border-white/5 bg-white/[0.02] flex flex-col justify-between"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <metric.icon size={20} className="text-[var(--accent-color)] opacity-40" />
                        </div>
                        <div className="space-y-1">
                            <div className="text-4xl font-serif tracking-tighter">{metric.value}</div>
                            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-muted)]">{metric.label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* User Management System */}
            <section className="mb-20 p-10 rounded-3xl border border-white/5 bg-white/[0.02]">
                <div className="flex justify-between items-center mb-10">
                    <h3 className="text-2xl font-serif">Member Directory</h3>
                    <div className="px-4 py-2 rounded-full border border-white/10 text-[9px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                        {users.length} Total Members
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5">
                                <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-muted)]">Name</th>
                                <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-muted)]">Email</th>
                                <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-muted)]">Role</th>
                                <th className="pb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-muted)]">Joined</th>
                                <th className="pb-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loadingUsers ? (
                                Array(3).fill(0).map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan={5} className="py-8"><div className="h-4 bg-white/5 rounded w-full"></div></td>
                                    </tr>
                                ))
                            ) : (
                                users.map((user) => (
                                    <tr key={user.id} className="group hover:bg-white/[0.02] transition-colors">
                                        <td className="py-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-serif text-lg capitalize border border-white/10">
                                                    {user.name.charAt(0)}
                                                </div>
                                                <span className="text-sm font-serif">{user.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-8">
                                            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                                                <Mail size={12} className="opacity-40" /> {user.email}
                                            </div>
                                        </td>
                                        <td className="py-8">
                                            <div className="flex items-center gap-2">
                                                <Shield size={12} className="text-[var(--accent-color)] opacity-60" />
                                                <span className="text-[10px] font-bold uppercase tracking-widest">{user.role}</span>
                                            </div>
                                        </td>
                                        <td className="py-8 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="py-8 text-right">
                                            <button className="p-2 opacity-0 group-hover:opacity-40 hover:!opacity-100 hover:text-red-500 transition-all">
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Core Operational Economics */}
            <div className="mb-20">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.4em] opacity-30 mb-8 px-4">System Sustainability</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {coreMetrics.map((metric, idx) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`p-10 rounded-[48px] border border-current/5 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white shadow-xl shadow-black/5'}`}
                        >
                            <div className="flex justify-between items-start mb-8">
                                <metric.icon size={20} className="opacity-20" style={{ color: metric.color }} />
                                <span className="text-[8px] font-bold uppercase tracking-widest text-[#c5a059]">{metric.trend}</span>
                            </div>
                            <div className="text-4xl font-serif italic mb-2 tracking-tighter" style={{ color: metric.color }}>{metric.value}</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest opacity-30">{metric.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="grid lg:grid-cols-[1.5fr,1fr] gap-16">
                {/* Integration Logs */}
                <section className={`p-10 rounded-[56px] border border-current/5 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white shadow-xl shadow-black/5'}`}>
                    <div className="flex justify-between items-center mb-10 px-4">
                        <div className="flex items-center gap-3">
                            <Workflow size={18} className="opacity-40" />
                            <h3 className="text-[12px] font-bold uppercase tracking-[0.4em] opacity-40">Gateway Traffic</h3>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                    </div>
                    <div className="space-y-4">
                        {logs.map((log) => (
                            <div key={log.id} className="flex gap-6 p-6 rounded-3xl border border-current/5 hover:bg-current/[0.02] transition-colors group">
                                <div className="pt-1">
                                    {log.type === 'info' && <AlertCircle size={16} className="opacity-30" />}
                                    {log.type === 'success' && <CheckCircle2 size={16} className="text-green-500" />}
                                    {log.type === 'warning' && <AlertCircle size={16} className="text-orange-500" />}
                                </div>
                                <div className="flex-1 flex justify-between items-center">
                                    <p className="text-sm font-serif italic opacity-60 group-hover:opacity-100 transition-opacity">
                                        {log.msg}
                                    </p>
                                    <span className="text-[8px] font-bold uppercase tracking-widest opacity-20">{log.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Subsystem Health */}
                <aside className="space-y-8">
                    <div className={`p-10 rounded-[56px] border border-current/5 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white shadow-xl shadow-black/5'}`}>
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] opacity-40 mb-10 px-2">Subsystem Integrity</h3>
                        <div className="space-y-8">
                            <SubsystemItem label="jose_dev_api" health={98} />
                            <SubsystemItem label="razakhacks" health={92} />
                            <SubsystemItem label="CocktailDB" health={100} />
                            <SubsystemItem label="P3L Auth" health={100} />
                        </div>
                    </div>

                    <div className="p-10 rounded-[48px] border border-dashed border-current/10 flex flex-col items-center justify-center text-center space-y-4">
                        <Lock size={24} className="opacity-20 mb-2" />
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">Auth Redundancy</h4>
                        <p className="text-[9px] font-serif italic opacity-20 max-w-[200px]">All P3L Auth tokens are currently synchronized across 4 nodes.</p>
                    </div>
                </aside>
            </div>

            {/* Add User Modal */}
            <AnimatePresence>
                {showAddUser && (
                    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => !provisioning && setShowAddUser(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className={`relative w-full max-w-lg p-12 rounded-[48px] border border-white/10 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white text-black'}`}
                        >
                            {!provisioning && (
                                <button onClick={() => setShowAddUser(false)} className="absolute top-8 right-8 opacity-20 hover:opacity-100 transition-opacity">
                                    <X size={20} />
                                </button>
                            )}

                            <form onSubmit={handleProvision} className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#c5a059]">User Authorization</label>
                                    <h2 className="text-4xl font-serif italic tracking-tighter">Provision New Node</h2>
                                </div>

                                <div className="space-y-6">
                                    <input
                                        required
                                        type="text"
                                        placeholder="Identity Name"
                                        value={userForm.name}
                                        onChange={e => setUserForm({ ...userForm, name: e.target.value })}
                                        className="w-full h-16 px-8 rounded-2xl bg-current/5 border border-current/5 outline-none focus:border-[#c5a059]/30 transition-all font-serif italic"
                                    />
                                    <input
                                        required
                                        type="email"
                                        placeholder="Auth Email"
                                        value={userForm.email}
                                        onChange={e => setUserForm({ ...userForm, email: e.target.value })}
                                        className="w-full h-16 px-8 rounded-2xl bg-current/5 border border-current/5 outline-none focus:border-[#c5a059]/30 transition-all font-serif italic"
                                    />
                                    <input
                                        required
                                        type="password"
                                        placeholder="Root Password"
                                        value={userForm.password}
                                        onChange={e => setUserForm({ ...userForm, password: e.target.value })}
                                        className="w-full h-16 px-8 rounded-2xl bg-current/5 border border-current/5 outline-none focus:border-[#c5a059]/30 transition-all font-serif italic"
                                    />
                                    <select
                                        value={userForm.role}
                                        onChange={e => setUserForm({ ...userForm, role: e.target.value })}
                                        className="w-full h-16 px-8 rounded-2xl bg-current/5 border border-current/5 outline-none focus:border-[#c5a059]/30 transition-all font-serif italic appearance-none"
                                    >
                                        <option>Client User</option>
                                        <option>Sub-Admin</option>
                                        <option>Admin</option>
                                        <option>API Developer</option>
                                    </select>
                                </div>

                                {message.text && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`p-4 rounded-xl text-[10px] font-bold uppercase tracking-widest text-center ${message.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}
                                    >
                                        {message.text}
                                    </motion.div>
                                )}

                                <button
                                    disabled={provisioning}
                                    className="w-full h-20 rounded-3xl bg-current text-[var(--bg-color)] font-bold uppercase tracking-[0.4em] text-[10px] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                                >
                                    {provisioning ? (
                                        <>
                                            <Loader2 size={16} className="animate-spin" /> Provisioning Node...
                                        </>
                                    ) : (
                                        'Finalize Provisioning'
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

const StatusItem = ({ label, status, icon: Icon, isOk }: any) => (
    <div className="flex items-center gap-4 p-8 rounded-2xl border border-white/5 bg-white/[0.01]">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isOk ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
            <Icon size={18} />
        </div>
        <div>
            <p className="text-[8px] font-bold uppercase tracking-widest opacity-20">{label}</p>
            <p className="text-sm font-serif">{status}</p>
        </div>
    </div>
);

const SubsystemItem = ({ label, health }: any) => {
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                <span className="opacity-40">{label}</span>
                <span className={health > 90 ? 'text-green-500' : 'text-orange-500'}>{health}%</span>
            </div>
            <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${health}%` }}
                    className={`h-full ${health > 90 ? 'bg-green-500' : 'bg-orange-500 opacity-60'}`}
                />
            </div>
        </div>
    );
};

export default Admin;
