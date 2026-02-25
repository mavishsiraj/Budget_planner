import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import {
    Brain, Target, BarChart3, MessageSquare,
    Zap, ShieldCheck, TrendingUp, Star,
    ArrowRight, Check, ChevronRight, Sparkles,
    CreditCard, PiggyBank, Wallet, Receipt,
    Twitter, Github, Linkedin, Instagram,
    Menu, X
} from 'lucide-react';

// ─── Animated Counter ─────────────────────────────────────────────────────────
const Counter = ({ end, suffix = '', duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, 16);
        return () => clearInterval(timer);
    }, [inView, end, duration]);

    return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

// ─── Floating Blobs ────────────────────────────────────────────────────────────
const Blob = ({ color, style }) => (
    <motion.div
        className="absolute rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: color, width: 400, height: 400, ...style }}
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
    />
);

// ─── Feature data ───────────────────────────────────────────────────────────────
const features = [
    {
        icon: Brain, color: '#1a9e8a', bg: '#e8faf7',
        darkBg: 'rgba(26,158,138,0.15)',
        title: 'AI Spending Analyzer',
        desc: `Our AI scans every transaction and surfaces patterns you'd never spot manually. Get weekly digests with actionable tips to trim wasteful spending.`,
        img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    },
    {
        icon: Target, color: '#6c5fd4', bg: '#f0eeff',
        darkBg: 'rgba(108,95,212,0.15)',
        title: 'Smart Budget Goals',
        desc: 'Set monthly goals for every spending category. The app auto-adjusts recommendations in real-time so you always stay on track — effortlessly.',
        img: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=80',
    },
    {
        icon: BarChart3, color: '#f25c40', bg: '#fff0ee',
        darkBg: 'rgba(242,92,64,0.15)',
        title: 'Financial Dashboard',
        desc: 'Beautiful charts, income vs expense breakdowns, and savings-rate tracking — all in one glanceable dashboard that updates in real-time.',
        img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80',
    },
    {
        icon: MessageSquare, color: '#f5b64a', bg: '#fff9ec',
        darkBg: 'rgba(245,182,74,0.15)',
        title: 'AI Chat Assistant',
        desc: 'Ask anything: "Where did my money go last month?" or "How can I save $500 faster?" — your AI money coach is always ready to help.',
        img: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80',
    },
];

// ─── Steps data ─────────────────────────────────────────────────────────────────
const steps = [
    { num: '01', icon: Receipt, color: '#1a9e8a', title: 'Add Transactions or Scan Receipts', desc: 'Log expenses manually in seconds or point your camera at any receipt — our AI extracts everything automatically.' },
    { num: '02', icon: Brain, color: '#6c5fd4', title: 'AI Analyzes Your Spending', desc: 'Machine learning categorizes every transaction, spots trends, and compares against your budget goals in real-time.' },
    { num: '03', icon: BarChart3, color: '#f25c40', title: 'Track Growth with Beautiful Dashboards', desc: 'Watch your net worth climb with live charts, savings progress, and AI-generated monthly summaries.' },
];

// ─── Testimonials ───────────────────────────────────────────────────────────────
const testimonials = [
    {
        name: 'Sarah K.', role: 'Freelance Designer', avatar: 'SK', color: '#1a9e8a', text: `Finally a budgeting app that doesn't feel like a spreadsheet! The AI insights are scary accurate.`, rating: 5
    },
    { name: 'Marcus T.', role: 'Software Engineer', avatar: 'MT', color: '#6c5fd4', text: 'Saved over $900 in my first two months. The spending analyzer pointed out subscriptions I totally forgot about.', rating: 5 },
    { name: 'Priya R.', role: 'Product Manager', avatar: 'PR', color: '#f25c40', text: 'The chat assistant is a game changer. I just ask it questions and it gives me a real financial plan.', rating: 5 },
    {
        name: 'Jin L.', role: 'Medical Student', avatar: 'JL', color: '#f5b64a', text: `Budget goals are so intuitive. The app nudges me when I'm about to overspend — saved my wallet many times!`, rating: 5
    },
    { name: 'Amara O.', role: 'Marketing Lead', avatar: 'AO', color: '#1a9e8a', text: 'Switched from a major competitor and never looked back. Beautiful design and actually intelligent insights.', rating: 5 },
];

// ─── Main Component ─────────────────────────────────────────────────────────────
const LandingPage = () => {
    const navigate = useNavigate();
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme !== 'light';
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // ── Theme palette ──────────────────────────────────────────────────────────
    const t = isDark ? {
        pageBg: '#0a0f1e',
        sectionAlt: '#0d1220',
        footer: '#080c18',
        navBg: scrolled ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.05)',
        navBorder: scrolled ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.10)',
        navShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : 'none',
        text: 'rgba(255,255,255,1)',
        textMuted: 'rgba(255,255,255,0.50)',
        textFaint: 'rgba(255,255,255,0.30)',
        card: 'rgba(255,255,255,0.05)',
        cardBorder: 'rgba(255,255,255,0.10)',
        heroBg: 'url("https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1400&q=80")',
        heroOverlay: 'linear-gradient(to bottom, #0a0f1e 0%, rgba(10,15,30,0.6) 50%, #0a0f1e 100%)',
        ctaBg: 'url("https://images.unsplash.com/photo-1559526324-593bc073d938?w=1400&q=80")',
        mobileMenu: 'rgba(15,20,40,0.96)',
        heroCard: 'rgba(255,255,255,0.07)',
        footerBorder: 'rgba(255,255,255,0.10)',
        fadeL: '#0d1220',
        fadeR: '#0d1220',
        stepCard: 'rgba(255,255,255,0.05)',
        statCard: 'rgba(255,255,255,0.04)',
        testimonial: 'rgba(255,255,255,0.05)',
        hrColor: 'rgba(255,255,255,0.10)',
        blobOpacity: '0.20',
    } : {
        pageBg: 'hsl(168,70%,93%)',
        sectionAlt: 'hsl(168,70%,90%)',
        footer: 'hsl(168,55%,88%)',
        navBg: scrolled ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.60)',
        navBorder: scrolled ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0.06)',
        navShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.10)' : 'none',
        text: '#0f1923',
        textMuted: 'rgba(15,25,35,0.55)',
        textFaint: 'rgba(15,25,35,0.35)',
        card: 'rgba(255,255,255,0.80)',
        cardBorder: 'rgba(0,0,0,0.08)',
        heroBg: 'url("https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1400&q=80")',
        heroOverlay: 'linear-gradient(to bottom, hsl(168,70%,93%) 0%, rgba(200,245,240,0.55) 50%, hsl(168,70%,93%) 100%)',
        ctaBg: 'url("https://images.unsplash.com/photo-1559526324-593bc073d938?w=1400&q=80")',
        mobileMenu: 'rgba(230,248,245,0.97)',
        heroCard: 'rgba(255,255,255,0.75)',
        footerBorder: 'rgba(0,0,0,0.08)',
        fadeL: 'hsl(168,70%,90%)',
        fadeR: 'hsl(168,70%,90%)',
        stepCard: 'rgba(255,255,255,0.70)',
        statCard: 'rgba(255,255,255,0.65)',
        testimonial: 'rgba(255,255,255,0.75)',
        hrColor: 'rgba(0,0,0,0.10)',
        blobOpacity: '0.12',
    };

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    const scrollTo = (id) => {
        setMenuOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const navLinks = [
        { label: 'Features', id: 'features' },
        { label: 'How it Works', id: 'how-it-works' },
        { label: 'Testimonials', id: 'testimonials' },
    ];

    const fadeUp = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
    const stagger = { show: { transition: { staggerChildren: 0.12 } } };

    return (
        <div className="min-h-screen overflow-x-hidden" style={{ background: t.pageBg, color: t.text }}>

            {/* ── Marketing Navbar ── */}
            <motion.header
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                className="fixed top-4 inset-x-0 z-50 flex justify-center"
            >
                <div className={`flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all duration-300`}
                    style={{ background: t.navBg, borderColor: t.navBorder, boxShadow: t.navShadow, backdropFilter: 'blur(20px)' }}>
                    {/* Logo */}
                    <div className="flex items-center gap-2 mr-4">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#1a9e8a' }}>
                            <Sparkles className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="font-bold text-sm" style={{ color: isDark ? '#fff' : '#1a9e8a' }}>BudgetAI</span>
                    </div>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map(({ label, id }) => (
                            <button key={id} onClick={() => scrollTo(id)}
                                className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:bg-black/10"
                                style={{ color: t.textMuted }}>
                                {label}
                            </button>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-2 ml-4">
                        <button onClick={() => navigate('/login')}
                            className="px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
                            style={{ color: t.textMuted }}>
                            Login
                        </button>
                        <button
                            onClick={() => navigate('/signup')}
                            className="px-4 py-1.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95"
                            style={{ background: '#1a9e8a' }}
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Mobile toggle */}
                    <button className="md:hidden ml-2 transition-colors" style={{ color: t.textMuted }} onClick={() => setMenuOpen(v => !v)}>
                        {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {menuOpen && (
                        <div className="absolute top-16 right-4 w-56 rounded-2xl border p-3 shadow-2xl"
                            style={{ background: t.mobileMenu, borderColor: t.navBorder, backdropFilter: 'blur(20px)' }}>
                            {navLinks.map(({ label, id }) => (
                                <button key={id} onClick={() => scrollTo(id)}
                                    className="w-full text-left px-4 py-2 rounded-xl text-sm transition-all hover:bg-black/10"
                                    style={{ color: t.textMuted }}>{label}</button>
                            ))}
                            <hr className="my-2" style={{ borderColor: t.hrColor }} />
                            <button onClick={() => navigate('/login')}
                                className="w-full text-left px-4 py-2 rounded-xl text-sm transition-all hover:bg-black/10"
                                style={{ color: t.textMuted }}>Login</button>
                            <button onClick={() => navigate('/signup')} className="w-full mt-1 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all" style={{ background: '#1a9e8a' }}>
                                Get Started
                            </button>
                        </div>
                    )}
                </AnimatePresence>
            </motion.header>

            {/* ── HERO ── */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: t.heroBg, opacity: isDark ? 0.20 : 0.15 }} />
                <div className="absolute inset-0" style={{ background: t.heroOverlay }} />

                <Blob color="#1a9e8a" style={{ top: '10%', left: '5%', opacity: t.blobOpacity }} />
                <Blob color="#6c5fd4" style={{ bottom: '15%', right: '5%', opacity: t.blobOpacity }} />
                <Blob color="#f5b64a" style={{ top: '40%', right: '20%', width: 200, height: 200, opacity: t.blobOpacity }} />

                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32">
                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
                        className="text-5xl md:text-7xl font-black leading-tight mb-6"
                        style={{ color: t.text }}
                    >
                        Your Smart{' '}
                        <span className="relative inline-block">
                            <span style={{ color: '#1a9e8a' }}>AI Financial</span>
                        </span>
                        <br />Companion
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                        className="text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
                        style={{ color: t.textMuted }}
                    >
                        AI expense tracking, smart budget goals, receipt scanning & real-time financial insights — all in one beautifully designed app.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => navigate('/signup')}
                            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(26,158,138,0.5)] active:scale-95"
                            style={{ background: '#1a9e8a' }}
                        >
                            Get Started Free
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold border backdrop-blur-sm transition-all duration-300 hover:scale-105 active:scale-95"
                            style={{
                                color: t.text,
                                borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(15,25,35,0.25)',
                                background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.55)',
                            }}
                        >
                            View Demo
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </motion.div>

                    {/* Trust pill */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
                        className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm"
                        style={{ color: t.textFaint }}>
                        {['No credit card required', 'Free forever plan', '10,000+ users'].map(t => (
                            <span key={t} className="flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5" style={{ color: '#1a9e8a' }} /> {t}
                            </span>
                        ))}
                    </motion.div>

                    {/* Hero floating card */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: [40, 0, -10, 0] }}
                        transition={{ duration: 1.2, delay: 0.8, times: [0, 0.5, 0.75, 1], repeat: 0, ease: 'easeOut' }}
                        className="mt-20 mx-auto max-w-xl rounded-3xl border px-8 py-6 shadow-2xl animate-float"
                        style={{ background: t.heroCard, borderColor: t.cardBorder, backdropFilter: 'blur(24px)' }}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <div>
                                <p className="text-xs uppercase tracking-widest mb-0.5" style={{ color: t.textFaint }}>Monthly Balance</p>
                                <p className="text-3xl font-black" style={{ color: t.text }}>$4,280.<span style={{ color: '#1a9e8a' }}>50</span></p>
                            </div>
                            <div className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'rgba(26,158,138,0.2)', color: '#1a9e8a' }}>
                                +12.4% ↑
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { label: 'Income', val: '$6,500', color: '#1a9e8a' },
                                { label: 'Expenses', val: '$2,219', color: '#f25c40' },
                                { label: 'Saved', val: '$4,281', color: '#6c5fd4' },
                            ].map(({ label, val, color }) => (
                                <div key={label} className="rounded-2xl px-3 py-3 text-center" style={{ background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.60)' }}>
                                    <p className="text-xs mb-1" style={{ color: t.textFaint }}>{label}</p>
                                    <p className="text-base font-bold" style={{ color }}>{val}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section id="features" className="py-28 px-6 relative" style={{ background: t.sectionAlt }}>
                <div className="max-w-6xl mx-auto">
                    <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} className="text-center mb-20">
                        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 mb-5" style={{ background: 'rgba(108,95,212,0.12)' }}>
                            <Zap className="w-3.5 h-3.5" style={{ color: '#6c5fd4' }} />
                            <span className="text-sm font-medium" style={{ color: '#6c5fd4' }}>Powerful features</span>
                        </motion.div>
                        <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black mb-4" style={{ color: t.text }}>Everything you need to <br />master your money</motion.h2>
                        <motion.p variants={fadeUp} className="text-lg max-w-xl mx-auto" style={{ color: t.textMuted }}>Four intelligent modules working together to give you total financial clarity.</motion.p>
                    </motion.div>

                    <div className="space-y-24">
                        {features.map((f, i) => {
                            const Icon = f.icon;
                            const isLeft = i % 2 === 0;
                            return (
                                <motion.div
                                    key={f.title}
                                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: '-60px' }}
                                    transition={{ duration: 0.7 }}
                                    className={`flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
                                >
                                    {/* Text side */}
                                    <div className="flex-1">
                                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-5" style={{ background: `${f.color}22` }}>
                                            <Icon className="w-4 h-4" style={{ color: f.color }} />
                                            <span className="text-sm font-semibold" style={{ color: f.color }}>{f.title}</span>
                                        </div>
                                        <h3 className="text-3xl font-black mb-4 leading-snug" style={{ color: t.text }}>{f.title}</h3>
                                        <p className="text-lg leading-relaxed mb-8" style={{ color: t.textMuted }}>{f.desc}</p>
                                        <button
                                            onClick={() => navigate('/signup')}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg active:scale-95"
                                            style={{ background: f.color }}
                                        >
                                            Try it free <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {/* Image side */}
                                    <motion.div
                                        className="flex-1 rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative"
                                        whileHover={{ scale: 1.03, y: -6 }}
                                        transition={{ duration: 0.3 }}
                                        style={{ background: f.darkBg }}
                                    >
                                        <img src={f.img} alt={f.title} className="w-full h-72 object-cover opacity-80" loading="lazy" />
                                        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${f.color}33 0%, transparent 70%)` }} />
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section id="how-it-works" className="py-28 px-6 relative overflow-hidden" style={{ background: t.pageBg }}>
                <Blob color="#1a9e8a" style={{ top: '20%', right: '10%', width: 300, height: 300, opacity: t.blobOpacity }} />
                <div className="max-w-5xl mx-auto relative z-10">
                    <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 mb-5" style={{ background: 'rgba(242,92,64,0.12)' }}>
                            <ShieldCheck className="w-3.5 h-3.5" style={{ color: '#f25c40' }} />
                            <span className="text-sm font-medium" style={{ color: '#f25c40' }}>Simple 3-step process</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: t.text }}>How it works</h2>
                        <p className="text-lg" style={{ color: t.textMuted }}>From setup to savings in under 5 minutes.</p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {steps.map((step, i) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={step.num}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15 }}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    className="relative rounded-3xl p-8 border cursor-default"
                                    style={{ background: t.stepCard, backdropFilter: 'blur(12px)', borderColor: t.cardBorder }}
                                >
                                    {/* Step number */}
                                    <div className="text-6xl font-black mb-4 select-none" style={{ color: `${step.color}33` }}>{step.num}</div>
                                    {/* Icon */}
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5" style={{ background: `${step.color}25` }}>
                                        <Icon className="w-6 h-6" style={{ color: step.color }} />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3" style={{ color: t.text }}>{step.title}</h3>
                                    <p className="leading-relaxed" style={{ color: t.textMuted }}>{step.desc}</p>

                                    {/* Connector arrow */}
                                    {i < steps.length - 1 && (
                                        <div className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 z-10">
                                            <ChevronRight className="w-6 h-6 text-white/20" />
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── SOCIAL PROOF ── */}
            <section id="testimonials" className="py-28 px-6" style={{ background: t.sectionAlt }}>
                <div className="max-w-6xl mx-auto">
                    {/* Stats */}
                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-24"
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    >
                        {[
                            { label: 'Expenses Tracked', value: 10000, suffix: '+', color: '#1a9e8a' },
                            { label: 'Total Managed', value: 5, prefix: '$', suffix: 'M+', color: '#6c5fd4' },
                            { label: 'Users Save More', value: 95, suffix: '%', color: '#f25c40' },
                            { label: 'Happy Users', value: 12000, suffix: '+', color: '#f5b64a' },
                        ].map(stat => (
                            <div key={stat.label} className="rounded-3xl p-6 text-center border"
                                style={{ background: t.statCard, borderColor: t.cardBorder }}>
                                <div className="text-3xl md:text-4xl font-black mb-2" style={{ color: stat.color }}>
                                    {stat.prefix || ''}<Counter end={stat.value} suffix={stat.suffix} />
                                </div>
                                <p className="text-sm" style={{ color: t.textMuted }}>{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>

                    {/* Testimonials */}
                    <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-4xl font-black mb-3" style={{ color: t.text }}>Loved by thousands</h2>
                        <p style={{ color: t.textMuted }}>Real people, real results.</p>
                    </motion.div>

                    <div className="relative overflow-hidden">
                        <motion.div
                            className="flex gap-5 py-4"
                            animate={{ x: ['0%', '-50%'] }}
                            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                            style={{ width: 'max-content' }}
                        >
                            {[...testimonials, ...testimonials].map((tm, i) => (
                                <div
                                    key={i}
                                    className="w-80 flex-shrink-0 rounded-3xl border p-6"
                                    style={{ background: t.testimonial, borderColor: t.cardBorder }}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: tm.color }}>
                                            {tm.avatar}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold" style={{ color: t.text }}>{tm.name}</p>
                                            <p className="text-xs" style={{ color: t.textFaint }}>{tm.role}</p>
                                        </div>
                                        <div className="ml-auto flex">
                                            {Array.from({ length: tm.rating }).map((_, si) => (
                                                <Star key={si} className="w-3.5 h-3.5 fill-current" style={{ color: '#f5b64a' }} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-sm leading-relaxed" style={{ color: t.textMuted }}>"{tm.text}"</p>
                                </div>
                            ))}
                        </motion.div>
                        {/* Fade edges */}
                        <div className="absolute inset-y-0 left-0 w-24 pointer-events-none" style={{ background: `linear-gradient(to right, ${t.fadeL}, transparent)` }} />
                        <div className="absolute inset-y-0 right-0 w-24 pointer-events-none" style={{ background: `linear-gradient(to left, ${t.fadeR}, transparent)` }} />
                    </div>
                </div>
            </section>

            {/* ── FINAL CTA ── */}
            <section className="py-28 px-6 relative overflow-hidden" style={{ background: t.pageBg }}>
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: t.ctaBg, opacity: isDark ? 0.15 : 0.12 }} />
                <Blob color="#6c5fd4" style={{ top: '10%', left: '10%', width: 300, height: 300, opacity: t.blobOpacity }} />
                <Blob color="#1a9e8a" style={{ bottom: '10%', right: '10%', width: 250, height: 250, opacity: t.blobOpacity }} />
                <div className="relative z-10 max-w-3xl mx-auto text-center">
                    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8" style={{ background: '#1a9e8a' }}>
                            <PiggyBank className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black mb-5 leading-tight" style={{ color: t.text }}>
                            Take control of your<br /><span style={{ color: '#1a9e8a' }}>finances today.</span>
                        </h2>
                        <p className="text-lg mb-10" style={{ color: t.textMuted }}>Join 12,000+ people already building better financial habits with AI.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => navigate('/signup')}
                                className="group inline-flex items-center gap-2 px-10 py-4 rounded-full text-base font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(26,158,138,0.5)] active:scale-95"
                                style={{ background: '#1a9e8a' }}
                            >
                                Start Free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-base font-semibold border transition-all hover:scale-105 active:scale-95"
                                style={{
                                    color: t.text,
                                    borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(15,25,35,0.25)',
                                    background: isDark ? 'transparent' : 'rgba(255,255,255,0.55)',
                                }}
                            >
                                Login
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="py-16 px-6 border-t" style={{ background: t.footer, borderColor: t.footerBorder }}>
                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#1a9e8a' }}>
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-bold text-lg" style={{ color: isDark ? '#fff' : '#1a9e8a' }}>BudgetAI</span>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: t.textFaint }}>Your intelligent financial companion, powered by AI.</p>
                        <div className="flex gap-3 mt-5">
                            {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                                <div key={i}
                                    className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                                    style={{ border: `1px solid ${t.cardBorder}`, background: 'transparent' }}
                                    onMouseEnter={e => e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.06)'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                    <Icon className="w-4 h-4" style={{ color: t.textFaint }} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Columns */}
                    {[
                        { title: 'Product', links: ['Dashboard', 'Expenses', 'Budget Goals', 'Analytics', 'AI Chat'] },
                        { title: 'Features', links: ['AI Analysis', 'Receipt Scan', 'Goal Tracking', 'Smart Alerts', 'Reports'] },
                        { title: 'Support', links: ['Help Center', 'Privacy Policy', 'Terms', 'Contact', 'Status'] },
                    ].map(col => (
                        <div key={col.title}>
                            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider" style={{ color: isDark ? 'rgba(255,255,255,0.80)' : 'rgba(15,25,35,0.70)' }}>{col.title}</h4>
                            <ul className="space-y-2.5">
                                {col.links.map(link => (
                                    <li key={link}>
                                        <a href="#" className="text-sm hover:opacity-80 transition-opacity" style={{ color: t.textFaint }}>{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: t.footerBorder }}>
                    <p className="text-sm" style={{ color: t.textFaint }}>© 2026 BudgetAI. All rights reserved.</p>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full text-xs border"
                        style={{ color: t.textFaint, borderColor: t.cardBorder, background: 'rgba(26,158,138,0.08)' }}>
                        <Sparkles className="w-3 h-3" style={{ color: '#1a9e8a' }} />
                        Built with AI-powered intelligence
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
