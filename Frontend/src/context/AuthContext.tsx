import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    role: string;
    name: string;
    email?: string;
    permissions: string[];
    token?: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (userData: User) => void;
    logout: () => void;
    isAuthenticated: boolean;
    isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem('p3l_session');
        if (saved) {
            try {
                setUser(JSON.parse(saved));
            } catch (e) {
                localStorage.removeItem('p3l_session');
            }
        }
        setLoading(false);
    }, []);

    const login = (userData: User) => {
        const permissions = userData.role === 'Admin' || userData.role === 'Lead Developer'
            ? ['all', 'manage_users', 'view_metrics']
            : ['read', 'create'];

        const finalUser = { ...userData, permissions };
        setUser(finalUser);
        localStorage.setItem('p3l_session', JSON.stringify(finalUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('p3l_session');
    };

    const isAdmin = user?.role === 'Admin' || user?.role === 'Lead Developer';

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
            logout,
            isAuthenticated: !!user,
            isAdmin
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
