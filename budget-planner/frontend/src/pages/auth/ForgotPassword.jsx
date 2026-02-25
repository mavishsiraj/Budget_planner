import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Sparkles, ArrowLeft, Mail, Send, CheckCircle2 } from 'lucide-react';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme !== 'light';
    const [email, setEmail] = useState('');
    const [focused, setFocused] = useState(false);
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const active = focused || email;

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => { setLoading(false); setSent(true); }, 1500);
    };

    // ── Theme palette ─────────────────────────────────────────────────────────
    const t = isDark ? {
        pageBg: '#0a0f1e',
        card: 'rgba(255,255,255,0.06)',
        cardBorder: 'rgba(255,255,255,0.15)',
        input: 'rgba(255,255,255,0.05)',
        inputBorder: 'rgba(255,255,255,0.15)',
        inputHover: 'rgba(255,255,255,0.25)',
        text: '#ffffff',
        textMuted: 'rgba(255,255,255,0.40)',
        textFaint: 'rgba(255,255,255,0.50)',
        emailStrong: 'rgba(255,255,255,0.80)',
        labelColor: 'rgba(255,255,255,0.40)',
        backLink: 'rgba(255,255,255,0.40)',
        inputText: '#ffffff',
        blobOpa: '0.15',
    } : {
        pageBg: 'hsl(168,70%,93%)',
        card: 'rgba(255,255,255,0.82)',
        cardBorder: 'rgba(0,0,0,0.08)',
        input: 'rgba(255,255,255,0.80)',
        inputBorder: 'rgba(0,0,0,0.10)',
        inputHover: 'rgba(0,0,0,0.18)',
        text: '#0f1923',
        textMuted: 'rgba(15,25,35,0.45)',
        textFaint: 'rgba(15,25,35,0.50)',
        emailStrong: 'rgba(15,25,35,0.80)',
        labelColor: 'rgba(15,25,35,0.35)',
        backLink: 'rgba(15,25,35,0.45)',
        inputText: '#0f1923',
        blobOpa: '0.10',
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden" style={{ background: t.pageBg }}>
            {/* Background */}
            <div className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&q=80')", opacity: isDark ? 0.10 : 0.08 }} />

            {/* Blobs */}
            <motion.div className="absolute w-96 h-96 rounded-full blur-3xl pointer-events-none"
                style={{ background: '#f25c40', top: '5%', left: '5%', opacity: t.blobOpa }}
                animate={{ x: [0, 30, 0], y: [0, -20, 0] }} transition={{ duration: 12, repeat: Infinity }} />
            <motion.div className="absolute w-72 h-72 rounded-full blur-3xl pointer-events-none"
                style={{ background: '#1a9e8a', bottom: '5%', right: '5%', opacity: t.blobOpa }}
                animate={{ x: [0, -20, 0], y: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity }} />

            <motion.div
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                className="relative z-10 w-full max-w-md"
            >
                {/* Card */}
                <div className="rounded-3xl border p-8 shadow-2xl" style={{ background: t.card, borderColor: t.cardBorder, backdropFilter: 'blur(24px)' }}>
                    {/* Logo */}
                    <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#f25c40' }}>
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-lg" style={{ color: t.text }}>BudgetAI</span>
                    </div>

                    <AnimatePresence mode="wait">
                        {!sent ? (
                            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                {/* Icon */}
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'rgba(242,92,64,0.18)' }}>
                                    <Mail className="w-7 h-7" style={{ color: '#f25c40' }} />
                                </div>

                                <h1 className="text-2xl font-black mb-2" style={{ color: t.text }}>Forgot password?</h1>
                                <p className="text-sm mb-8 leading-relaxed" style={{ color: t.textMuted }}>
                                    No worries! Enter your email and we'll send you a link to reset your password.
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Floating label input */}
                                    <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl border transition-all duration-300`}
                                        style={{
                                            background: t.input,
                                            borderColor: active ? '#f25c40' : t.inputBorder,
                                            boxShadow: active ? '0 0 0 3px rgba(242,92,64,0.15)' : 'none',
                                        }}>
                                        <Mail className="w-4 h-4 shrink-0 transition-colors" style={{ color: active ? '#f25c40' : t.labelColor }} />
                                        <div className="relative flex-1">
                                            <label htmlFor="reset-email"
                                                className="absolute left-0 transition-all duration-200 pointer-events-none select-none"
                                                style={{
                                                    top: active ? '0' : '50%',
                                                    transform: active ? 'translateY(0)' : 'translateY(-50%)',
                                                    fontSize: active ? '0.75rem' : '0.875rem',
                                                    fontWeight: active ? '600' : '400',
                                                    color: active ? '#f25c40' : t.labelColor,
                                                }}>
                                                Email address
                                            </label>
                                            <input
                                                id="reset-email"
                                                type="email"
                                                value={email}
                                                onChange={e => setEmail(e.target.value)}
                                                onFocus={() => setFocused(true)}
                                                onBlur={() => setFocused(false)}
                                                className="w-full bg-transparent text-sm outline-none pt-4 pb-0 caret-[#f25c40]"
                                                style={{ color: t.inputText }}
                                            />
                                        </div>
                                    </div>

                                    <motion.button
                                        type="submit"
                                        disabled={loading || !email}
                                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                                        className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-bold text-white shadow-xl transition-all disabled:opacity-50"
                                        style={{ background: '#f25c40' }}
                                    >
                                        {loading ? (
                                            <motion.div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                                                animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }} />
                                        ) : (
                                            <> Send Reset Link <Send className="w-4 h-4" /> </>
                                        )}
                                    </motion.button>
                                </form>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-6"
                            >
                                <motion.div
                                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 200, damping: 14 }}
                                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                                    style={{ background: 'rgba(26,158,138,0.18)' }}
                                >
                                    <CheckCircle2 className="w-8 h-8" style={{ color: '#1a9e8a' }} />
                                </motion.div>
                                <h2 className="text-2xl font-black mb-3" style={{ color: t.text }}>Check your inbox!</h2>
                                <p className="text-sm leading-relaxed mb-6" style={{ color: t.textFaint }}>
                                    We've sent a password reset link to<br />
                                    <span className="font-semibold" style={{ color: t.emailStrong }}>{email}</span>
                                </p>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl text-sm font-bold text-white transition-all hover:scale-105 active:scale-95"
                                    style={{ background: '#1a9e8a' }}
                                >
                                    Back to Login
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Back link */}
                    {!sent && (
                        <div className="mt-6 flex justify-center">
                            <Link to="/login" className="inline-flex items-center gap-1.5 text-sm transition-colors hover:opacity-80"
                                style={{ color: t.backLink }}>
                                <ArrowLeft className="w-3.5 h-3.5" /> Back to login
                            </Link>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
