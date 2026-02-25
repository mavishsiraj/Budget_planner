import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff, Sparkles, ArrowRight, User, Mail, Lock } from 'lucide-react';

const FloatingInput = ({ id, label, type = 'text', value, onChange, icon: Icon, isDark }) => {
    const [focused, setFocused] = useState(false);
    const [showPw, setShowPw] = useState(false);
    const isPassword = type === 'password';
    const active = focused || value;

    return (
        <div className="relative group">
            <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl border transition-all duration-300 ${active
                ? 'border-[#6c5fd4] shadow-[0_0_0_3px_rgba(108,95,212,0.15)]'
                : isDark ? 'border-white/15 hover:border-white/25' : 'border-black/10 hover:border-black/20'
                }`}
                style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.80)' }}>
                {Icon && <Icon className={`w-4 h-4 shrink-0 transition-colors duration-200 ${active ? 'text-[#6c5fd4]' : isDark ? 'text-white/30' : 'text-black/25'}`} />}
                <div className="relative flex-1">
                    <label
                        htmlFor={id}
                        className={`absolute left-0 transition-all duration-200 pointer-events-none select-none ${active
                            ? 'top-0 text-xs font-semibold text-[#6c5fd4] translate-y-0'
                            : `top-1/2 -translate-y-1/2 text-sm ${isDark ? 'text-white/40' : 'text-black/35'}`
                            }`}
                    >
                        {label}
                    </label>
                    <input
                        id={id}
                        type={isPassword ? (showPw ? 'text' : 'password') : type}
                        value={value}
                        onChange={onChange}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        className="w-full bg-transparent text-sm outline-none pt-4 pb-0 caret-[#6c5fd4]"
                        style={{ color: isDark ? '#fff' : '#0f1923' }}
                    />
                </div>
                {isPassword && (
                    <button type="button" onClick={() => setShowPw(v => !v)}
                        className="transition-colors"
                        style={{ color: isDark ? 'rgba(255,255,255,0.30)' : 'rgba(15,25,35,0.30)' }}>
                        {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                )}
            </div>
        </div>
    );
};

const Signup = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme !== 'light';
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        if (form.password !== form.confirm) {
            setError('Passwords do not match');
            return;
        }
        setLoading(true);
        try {
            await register(form.name, form.email, form.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Sign up failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const perks = [
        { color: '#1a9e8a', text: 'AI-powered spending insights' },
        { color: '#6c5fd4', text: 'Smart budget goals & alerts' },
        { color: '#f25c40', text: 'Receipt scanning in seconds' },
        { color: '#f5b64a', text: 'Beautiful financial dashboards' },
    ];

    // ── Theme palette ─────────────────────────────────────────────────────────
    const t = isDark ? {
        pageBg: '#0a0f1e',
        leftBg: '#0d1220',
        text: '#ffffff',
        textMuted: 'rgba(255,255,255,0.40)',
        perkText: 'rgba(255,255,255,0.70)',
        legalText: 'rgba(255,255,255,0.30)',
        imgOpacity: 0.20,
    } : {
        pageBg: 'hsl(168,70%,93%)',
        leftBg: 'hsl(168,65%,88%)',
        text: '#0f1923',
        textMuted: 'rgba(15,25,35,0.45)',
        perkText: 'rgba(15,25,35,0.65)',
        legalText: 'rgba(15,25,35,0.40)',
        imgOpacity: 0.12,
    };

    return (
        <div className="h-screen overflow-hidden flex" style={{ background: t.pageBg }}>

            {/* ── Left Panel ── */}
            <div className="hidden lg:flex relative flex-1 flex-col justify-center gap-12 overflow-hidden" style={{ background: t.leftBg }}>
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=80')", opacity: t.imgOpacity }}
                />
                <motion.div className="absolute w-80 h-80 rounded-full opacity-20 blur-3xl" style={{ background: '#6c5fd4', top: '5%', right: '0%' }}
                    animate={{ y: [0, -20, 0] }} transition={{ duration: 10, repeat: Infinity }} />
                <motion.div className="absolute w-64 h-64 rounded-full opacity-15 blur-3xl" style={{ background: '#1a9e8a', bottom: '10%', left: '5%' }}
                    animate={{ y: [0, 20, 0] }} transition={{ duration: 13, repeat: Infinity }} />

                <div className="relative z-10 px-10 pt-10 pb-4">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#6c5fd4' }}>
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-lg" style={{ color: t.text }}>BudgetAI</span>
                    </div>
                </div>

                <div className="relative z-10 px-10 py-4">
                    <h2 className="text-3xl font-black leading-tight mb-6" style={{ color: t.text }}>
                        Start your journey to<br /><span style={{ color: '#6c5fd4' }}>financial freedom.</span>
                    </h2>
                    <div className="space-y-3">
                        {perks.map((p, i) => (
                            <motion.div key={p.text}
                                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-3">
                                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: p.color }}>
                                    <span className="text-white text-xs font-bold">✓</span>
                                </div>
                                <span className="text-sm" style={{ color: t.perkText }}>{p.text}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Right Panel: Form ── */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12 overflow-y-auto" style={{ background: t.pageBg }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                    className="w-full max-w-md py-8"
                >
                    {/* Mobile logo */}
                    <div className="flex lg:hidden items-center gap-2 mb-8 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#6c5fd4' }}>
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-lg" style={{ color: t.text }}>BudgetAI</span>
                    </div>

                    <h1 className="text-3xl font-black mb-2" style={{ color: t.text }}>Create your account</h1>
                    <p className="mb-8" style={{ color: t.textMuted }}>Start tracking smarter, saving better.</p>

                    {error && (
                        <div className="mb-4 px-4 py-3 rounded-xl text-sm font-medium bg-red-500/10 border border-red-500/30 text-red-500">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSignup} className="space-y-4">
                        <FloatingInput id="name" label="Full name" type="text" value={form.name} onChange={set('name')} icon={User} isDark={isDark} />
                        <FloatingInput id="email" label="Email address" type="email" value={form.email} onChange={set('email')} icon={Mail} isDark={isDark} />
                        <FloatingInput id="password" label="Password" type="password" value={form.password} onChange={set('password')} icon={Lock} isDark={isDark} />
                        <FloatingInput id="confirm" label="Confirm password" type="password" value={form.confirm} onChange={set('confirm')} icon={Lock} isDark={isDark} />

                        <p className="text-xs px-1" style={{ color: t.legalText }}>
                            By signing up you agree to our{' '}
                            <a href="#" className="underline" style={{ color: '#6c5fd4' }}>Terms</a> and{' '}
                            <a href="#" className="underline" style={{ color: '#6c5fd4' }}>Privacy Policy</a>.
                        </p>

                        <motion.button
                            type="submit"
                            disabled={loading}
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-bold text-white shadow-xl transition-all disabled:opacity-70 mt-2"
                            style={{ background: '#6c5fd4' }}
                        >
                            {loading ? (
                                <motion.div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                                    animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }} />
                            ) : (
                                <> Create Account <ArrowRight className="w-4 h-4" /> </>
                            )}
                        </motion.button>
                    </form>

                    <p className="text-center mt-6 text-sm" style={{ color: t.textMuted }}>
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold hover:underline" style={{ color: '#6c5fd4' }}>Log in</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;
