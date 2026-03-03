import React from 'react';
import { NavLink } from 'react-router-dom';
import { Search, PlusSquare, Book, User, Terminal } from 'lucide-react';

const BottomNav: React.FC = () => {
    const navItems = [
        { name: 'Discover', path: '/', icon: Search },
        { name: 'Create', path: '/create', icon: PlusSquare },
        { name: 'Collections', path: '/collections', icon: Book },
        { name: 'Profile', path: '/profile', icon: User },
        { name: 'Dev', path: '/dev', icon: Terminal },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-20 glass-card rounded-b-none border-x-0 border-b-0 backdrop-blur-xl flex justify-around items-center px-4 pb-2 z-50">
            {navItems.map((item) => (
                <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) =>
                        `nav-item ${isActive ? 'nav-item-active' : 'text-[var(--text-secondary)] opacity-60'}`
                    }
                >
                    <item.icon size={24} strokeWidth={1.5} />
                    <span className="text-[10px] font-medium uppercase tracking-widest">{item.name}</span>
                </NavLink>
            ))}
        </nav>
    );
};

export default BottomNav;
