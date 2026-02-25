import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff, Sparkles, ArrowRight, Wallet } from 'lucide-react';

const FloatingInput = ({ id, label, type = 'text', value, onChange, icon: Icon, isDark }) => {
    const [focused, setFocused] = useState(false);
    const active = focused || value;
    return (
        <div className="relative group">
            <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl border transition-all duration-300 ${active
                ? 'border-[#1a9e8a] shadow-[0_0_0_3px_rgba(26,158,138,0.15)]'
                : isDark ? 'border-white/15 hover:border-white/25' : 'border-black/10 hover:border-black/20'
                }`}
                style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.80)' }}>
                {Icon && <Icon className={`w-4 h-4 shrink-0 transition-colors duration-200 ${active ? 'text-[#1a9e8a]' : isDark ? 'text-white/30' : 'text-black/25'}`} />}
                <div className="relative flex-1">
                    <label
                        htmlFor={id}
                        className={`absolute left-0 transition-all duration-200 pointer-events-none select-none ${active
                            ? 'top-0 text-xs font-semibold text-[#1a9e8a] translate-y-0'
                            : `top-1/2 -translate-y-1/2 text-sm ${isDark ? 'text-white/40' : 'text-black/35'}`
                            }`}
                    >
                        {label}
                    </label>
                    <input
                        id={id}
                        type={type}
                        value={value}
                        onChange={onChange}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        className="w-full bg-transparent text-sm outline-none pt-4 pb-0 caret-[#1a9e8a]"
                        style={{ color: isDark ? '#fff' : '#0f1923' }}
                    />
                </div>
            </div>
        </div>
    );
};

const Login = () => {
    const navigate = useNavigate();
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme !== 'light';
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // ── Theme palette ─────────────────────────────────────────────────────────
    const t = isDark ? {
        pageBg: '#0a0f1e',
        leftBg: '#0d1525',
        text: '#ffffff',
        textMuted: 'rgba(255,255,255,0.40)',
        card: 'rgba(255,255,255,0.06)',
        cardBorder: 'rgba(255,255,255,0.10)',
        quoteText: 'rgba(255,255,255,0.80)',
        nameTxt: '#ffffff',
        roleTxt: 'rgba(255,255,255,0.40)',
        subText: 'rgba(255,255,255,0.50)',
        imgOpacity: 0.25,
    } : {
        pageBg: 'hsl(168,70%,93%)',
        leftBg: 'hsl(168,65%,88%)',
        text: '#0f1923',
        textMuted: 'rgba(15,25,35,0.45)',
        card: 'rgba(255,255,255,0.80)',
        cardBorder: 'rgba(0,0,0,0.08)',
        quoteText: 'rgba(15,25,35,0.75)',
        nameTxt: '#0f1923',
        roleTxt: 'rgba(15,25,35,0.45)',
        subText: 'rgba(15,25,35,0.50)',
        imgOpacity: 0.15,
    };

    return (
        <div className="h-screen overflow-hidden flex" style={{ background: t.pageBg }}>

            {/* ── Left Panel: Image ── */}
            <div className="hidden lg:flex relative flex-1 flex-col justify-center gap-10 overflow-hidden" style={{ background: t.leftBg }}>
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=80')", opacity: t.imgOpacity }}
                />
                {/* Animated blobs */}
                <motion.div className="absolute w-96 h-96 rounded-full opacity-15 blur-3xl" style={{ background: '#1a9e8a', top: '10%', left: '5%' }}
                    animate={{ x: [0, 20, 0], y: [0, -15, 0] }} transition={{ duration: 10, repeat: Infinity }} />
                <motion.div className="absolute w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: '#6c5fd4', bottom: '15%', right: '10%' }}
                    animate={{ x: [0, -20, 0], y: [0, 20, 0] }} transition={{ duration: 12, repeat: Infinity }} />

                <div className="relative z-10 px-10 pt-10 pb-4">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#1a9e8a' }}>
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-lg" style={{ color: t.text }}>BudgetAI</span>
                    </div>
                </div>

                <div className="relative z-10 px-10 py-4">
                    <div className="rounded-3xl border p-6 mb-6" style={{ background: t.card, borderColor: t.cardBorder, backdropFilter: 'blur(12px)' }}>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: t.quoteText }}>"BudgetAI helped me save $1,200 in just three months. The AI suggestions are truly game-changing."</p>
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: '#1a9e8a' }}>SK</div>
                            <div>
                                <p className="text-sm font-semibold" style={{ color: t.nameTxt }}>Sarah K.</p>
                                <p className="text-xs" style={{ color: t.roleTxt }}>Freelance Designer</p>
                            </div>
                        </div>
                    </div>
                    <h2 className="text-3xl font-black leading-tight" style={{ color: t.text }}>
                        Take control of<br /><span style={{ color: '#1a9e8a' }}>your finances.</span>
                    </h2>
                    <p className="mt-3" style={{ color: t.subText }}>Join 12,000+ people building smarter money habits.</p>
                </div>
            </div>

            {/* ── Right Panel: Form ── */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12 overflow-y-auto" style={{ background: t.pageBg }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                    className="w-full max-w-md"
                >
                    {/* Mobile logo */}
                    <div className="flex lg:hidden items-center gap-2 mb-8">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#1a9e8a' }}>
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-lg" style={{ color: t.text }}>BudgetAI</span>
                    </div>

                    <h1 className="text-3xl font-black mb-2" style={{ color: t.text }}>Welcome back</h1>
                    <p className="mb-8" style={{ color: t.textMuted }}>Log in to your financial dashboard</p>

                    {error && (
                        <div className="mb-4 px-4 py-3 rounded-xl text-sm font-medium bg-red-500/10 border border-red-500/30 text-red-500">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                        <FloatingInput id="email" label="Email address" type="email" value={email} onChange={e => setEmail(e.target.value)} icon={Wallet} isDark={isDark} />
                        <div className="relative">
                            <FloatingInput id="password" label="Password" type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} icon={Sparkles} isDark={isDark} />
                            <button type="button" onClick={() => setShowPw(v => !v)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors z-10"
                                style={{ color: isDark ? 'rgba(255,255,255,0.40)' : 'rgba(15,25,35,0.35)' }}>
                                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>

                        <div className="flex justify-end">
                            <Link to="/forgot-password" className="text-xs hover:underline" style={{ color: '#1a9e8a' }}>Forgot password?</Link>
                        </div>

                        <motion.button
                            type="submit"
                            disabled={loading}
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-bold text-white shadow-xl transition-all disabled:opacity-70"
                            style={{ background: '#1a9e8a' }}
                        >
                            {loading ? (
                                <motion.div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                                    animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }} />
                            ) : (
                                <> Log In <ArrowRight className="w-4 h-4" /> </>
                            )}
                        </motion.button>
                    </form>

                    <p className="text-center mt-6 text-sm" style={{ color: t.textMuted }}>
                        Don't have an account?{' '}
                        <Link to="/signup" className="font-semibold hover:underline" style={{ color: '#1a9e8a' }}>Sign up free</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
