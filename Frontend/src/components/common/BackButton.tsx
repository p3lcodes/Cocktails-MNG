import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const BackButton: React.FC = () => {
    const navigate = useNavigate();

    return (
        <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="fixed top-8 left-8 z-[100] flex items-center gap-3 px-6 h-12 bg-[var(--text-primary)]/5 border border-[var(--text-primary)]/10 backdrop-blur-xl rounded-full text-[10px] uppercase font-bold tracking-widest hover:bg-[var(--text-primary)]/10 hover:border-[var(--text-primary)]/20 transition-all text-[var(--text-primary)]/60 hover:text-[var(--text-primary)] group"
        >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back
        </motion.button>
    );
};

export default BackButton;
