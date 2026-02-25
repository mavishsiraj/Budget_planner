import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Sun, Moon, ChevronDown, Check } from 'lucide-react';
import { useBudget } from '@/contexts/BudgetContext';
import { CURRENCIES } from '@/types/budget';

// Currency codes in a sensible cycle order
const CURRENCY_KEYS = Object.keys(CURRENCIES); // ['USD','EUR','GBP','JPY','INR']

const FloatingControls = () => {
    const { resolvedTheme, setTheme } = useTheme();
    const { currency, setCurrency } = useBudget();
    const [currOpen, setCurrOpen] = useState(false);

    const isDark = resolvedTheme !== 'light';

    // ── Palette ──────────────────────────────────────────────────────────────
    const pill = {
        bg: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.75)',
        border: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.10)',
        shadow: isDark ? '0 8px 32px rgba(0,0,0,0.45)' : '0 8px 32px rgba(0,0,0,0.10)',
        text: isDark ? '#ffffff' : '#0f1923',
        muted: isDark ? 'rgba(255,255,255,0.45)' : 'rgba(15,25,35,0.50)',
        hover: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)',
        dropBg: isDark ? 'rgba(15,20,40,0.95)' : 'rgba(255,255,255,0.97)',
    };

    const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');

    return (
        <div className="fixed top-4 right-4 z-[9999] flex flex-col items-end gap-2">

            {/* Currency dropdown list */}
            <AnimatePresence>
                {currOpen && (
                    <motion.div
                        key="curr-drop"
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full mt-2 right-0 rounded-2xl border overflow-hidden shadow-2xl"
                        style={{ background: pill.dropBg, borderColor: pill.border, backdropFilter: 'blur(24px)', minWidth: '160px' }}
                    >
                        {CURRENCY_KEYS.map((code) => {
                            const { symbol, name } = CURRENCIES[code];
                            const selected = code === currency;
                            return (
                                <button
                                    key={code}
                                    onClick={() => { setCurrency(code); setCurrOpen(false); }}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all text-left"
                                    style={{
                                        background: selected ? 'rgba(26,158,138,0.12)' : 'transparent',
                                        color: selected ? '#1a9e8a' : pill.text,
                                    }}
                                    onMouseEnter={e => { if (!selected) e.currentTarget.style.background = pill.hover; }}
                                    onMouseLeave={e => { if (!selected) e.currentTarget.style.background = 'transparent'; }}
                                >
                                    <span className="font-bold w-5 text-center">{symbol}</span>
                                    <span className="flex-1">{code}</span>
                                    {selected && <Check className="w-3.5 h-3.5" />}
                                </button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main pill - wrapped in relative so dropdown positions correctly */}
            <div className="relative">
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.3, type: 'spring', stiffness: 240, damping: 22 }}
                    className="flex items-center rounded-full border"
                    style={{
                        background: pill.bg,
                        borderColor: pill.border,
                        boxShadow: pill.shadow,
                        backdropFilter: 'blur(20px)',
                    }}
                >
                    {/* Currency button */}
                    <button
                        onClick={() => setCurrOpen(v => !v)}
                        className="flex items-center gap-2 pl-5 pr-4 py-3 rounded-l-full text-sm font-semibold transition-all duration-200 select-none"
                        style={{ color: pill.text }}
                        title="Change currency"
                    >
                        <motion.span
                            key={currency}
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center gap-1.5"
                        >
                            <span className="text-base font-bold" style={{ color: '#1a9e8a' }}>{CURRENCIES[currency].symbol}</span>
                            <span className="text-sm font-medium" style={{ color: pill.muted }}>{currency}</span>
                        </motion.span>
                        <motion.div
                            animate={{ rotate: currOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ChevronDown className="w-3.5 h-3.5" style={{ color: pill.muted }} />
                        </motion.div>
                    </button>

                    {/* Divider */}
                    <div className="w-px h-6 mx-1" style={{ background: pill.border }} />

                    {/* Theme toggle button */}
                    <button
                        onClick={toggleTheme}
                        className="flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200 hover:scale-110 active:scale-95"
                        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        <AnimatePresence mode="wait">
                            {isDark ? (
                                <motion.div
                                    key="sun"
                                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <Sun className="w-5 h-5" style={{ color: '#f5b64a' }} />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="moon"
                                    initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                    exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <Moon className="w-5 h-5" style={{ color: '#6c5fd4' }} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default FloatingControls;
