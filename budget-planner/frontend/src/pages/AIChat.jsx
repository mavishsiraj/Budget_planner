import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBudget } from '@/contexts/BudgetContext';
import { CURRENCIES } from '@/types/budget';
import { Send, Bot, User, Sparkles, Zap, Lightbulb, Plus, Trash2, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import api from '@/services/api';

const SUGGESTIONS = [
    { label: "What's my biggest expense?", icon: "🏆" },
    { label: "How much have I saved this month?", icon: "💰" },
    { label: "Can you analyze my spending?", icon: "📊" },
    { label: "Suggest ways to reduce expenses", icon: "💡" },
];

const STORAGE_KEY = 'budgetai_chat_sessions';
const newSession = () => ({
    id: Date.now().toString(),
    title: 'New Chat',
    messages: [{ role: 'assistant', content: "Hi! 👋 I'm your AI financial assistant. I can help you analyze your spending, income, and budget. Ask me anything about your finances!" }],
    history: [],
    createdAt: Date.now(),
});

const loadSessions = () => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.length > 0) return parsed;
        }
    } catch { /* ignore */ }
    return [newSession()];
};

const saveSessions = (sessions) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions)); } catch { /* ignore */ }
};

// Strip **bold** markers into real bold JSX
const parseBold = (text) => {
    const parts = String(text).split(/\*\*(.*?)\*\*/g);
    return parts.map((p, i) => i % 2 === 1 ? <strong key={i}>{p}</strong> : p);
};

const AIChat = () => {
    const { currency } = useBudget();
    const currencySymbol = CURRENCIES[currency]?.symbol || currency;
    const [sessions, setSessions] = useState(loadSessions);
    const [activeId, setActiveId] = useState(() => loadSessions()[0].id);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const scrollRef = useRef(null);

    const activeSession = sessions.find(s => s.id === activeId) || sessions[0];

    // Persist to localStorage whenever sessions change
    useEffect(() => { saveSessions(sessions); }, [sessions]);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [activeSession?.messages, isTyping]);

    const updateSession = useCallback((id, updater) => {
        setSessions(prev => prev.map(s => s.id === id ? updater(s) : s));
    }, []);

    const handleNewChat = () => {
        const session = newSession();
        setSessions(prev => [session, ...prev]);
        setActiveId(session.id);
        setInput('');
    };

    const handleDeleteSession = (id, e) => {
        e.stopPropagation();
        setSessions(prev => {
            const next = prev.filter(s => s.id !== id);
            if (next.length === 0) {
                const fresh = newSession();
                setActiveId(fresh.id);
                return [fresh];
            }
            if (id === activeId) setActiveId(next[0].id);
            return next;
        });
    };

    const handleSend = async (text) => {
        const msg = text || input;
        if (!msg.trim() || isTyping) return;

        const userMsg = { role: 'user', content: msg };
        const newHistory = [...(activeSession.history || []), { role: 'user', content: msg }];

        // Determine session title from first user message
        const isFirstUserMsg = !activeSession.history.some(h => h.role === 'user');
        const newTitle = isFirstUserMsg ? msg.slice(0, 40) : activeSession.title;

        // Optimistically add user message
        updateSession(activeId, s => ({
            ...s,
            title: newTitle,
            messages: [...s.messages, userMsg],
            history: newHistory,
        }));
        setInput('');
        setIsTyping(true);

        try {
            const res = await api.post('/ai/chat', {
                messages: newHistory,
                currency,
                symbol: currencySymbol,
            });
            const reply = res.data.reply;
            // Only append assistant reply — userMsg was already added above
            updateSession(activeId, s => ({
                ...s,
                messages: [...s.messages, { role: 'assistant', content: reply }],
                history: [...newHistory, { role: 'assistant', content: reply }],
            }));
        } catch {
            updateSession(activeId, s => ({
                ...s,
                messages: [...s.messages, { role: 'assistant', content: '⚠️ Sorry, I had trouble connecting to the AI. Please try again.' }],
                history: newHistory,
            }));
        } finally {
            setIsTyping(false);
        }
    };

    const handleInsights = async () => {
        if (isTyping) return;
        const promptMsg = { role: 'user', content: '🔍 Give me AI insights on my finances' };
        updateSession(activeId, s => ({ ...s, messages: [...s.messages, promptMsg] }));
        setIsTyping(true);
        try {
            const res = await api.post('/ai/insights', { currency, symbol: currencySymbol });
            const reply = res.data.insights;
            updateSession(activeId, s => ({ ...s, messages: [...s.messages, { role: 'assistant', content: reply }] }));
        } catch {
            updateSession(activeId, s => ({ ...s, messages: [...s.messages, { role: 'assistant', content: '⚠️ Could not load insights right now.' }] }));
        } finally {
            setIsTyping(false);
        }
    };

    const isFirstMsg = activeSession.messages.length <= 1;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="h-[calc(100vh-120px)] flex gap-4"
        >
            {/* ── Sidebar ── */}
            <AnimatePresence initial={false}>
                {sidebarOpen && (
                    <motion.div
                        key="sidebar"
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 240, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="glass rounded-2xl flex flex-col overflow-hidden shrink-0"
                        style={{ minWidth: 0 }}
                    >
                        {/* Sidebar header */}
                        <div className="px-4 pt-4 pb-3 border-b border-border/50">
                            <button
                                onClick={handleNewChat}
                                className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-base font-semibold text-white transition-all hover:opacity-90"
                                style={{ background: 'linear-gradient(135deg,#1a9e8a,#6c5fd4)' }}
                            >
                                <Plus className="w-4 h-4" /> New Chat
                            </button>
                        </div>

                        {/* Session list */}
                        <div className="flex-1 overflow-y-auto py-2 space-y-1 px-2">
                            {sessions.map(s => (
                                <button
                                    key={s.id}
                                    onClick={() => setActiveId(s.id)}
                                    className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-sm transition-all group ${s.id === activeId ? 'bg-primary/15 text-primary font-semibold' : 'hover:bg-secondary/60 text-muted-foreground'}`}
                                >
                                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                                    <span className="flex-1 truncate">{s.title}</span>
                                    <span
                                        onClick={(e) => handleDeleteSession(s.id, e)}
                                        className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:text-destructive transition-all cursor-pointer"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Main Chat Panel ── */}
            <div className="flex-1 flex flex-col gap-4 min-w-0">
                {/* Header */}
                <div className="glass-card px-5 py-3 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(v => !v)}
                            className="p-1.5 rounded-lg hover:bg-secondary/60 transition-colors text-muted-foreground"
                        >
                            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </button>
                        <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shadow-md">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h1 className="text-base font-bold">AI Financial Assistant</h1>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <p className="text-xs text-muted-foreground">Online · Powered by your financial data</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleInsights}
                            disabled={isTyping}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:scale-105 disabled:opacity-50"
                            style={{ background: 'rgba(108,95,212,0.12)', color: '#6c5fd4' }}
                        >
                            <Lightbulb className="w-3.5 h-3.5" /> AI Insights
                        </button>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                            <Zap className="w-3 h-3" /> AI Powered
                        </div>
                    </div>
                </div>

                {/* Messages + Input */}
                <div className="glass-card flex-1 flex flex-col overflow-hidden">
                    {/* Messages */}
                    <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                        <AnimatePresence>
                            {activeSession.messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    {msg.role === 'assistant' && (
                                        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center shrink-0 mt-1 shadow-sm">
                                            <Bot className="w-4 h-4 text-white" />
                                        </div>
                                    )}
                                    <div className={`rounded-2xl px-4 py-3 max-w-[78%] shadow-sm text-sm leading-relaxed ${msg.role === 'user'
                                        ? 'bg-primary text-white rounded-tr-sm'
                                        : 'bg-card border border-border text-foreground rounded-tl-sm'}`}>
                                        {msg.role === 'assistant' ? (
                                            <div className="prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_strong]:text-primary [&_h2]:text-sm [&_h2]:font-bold [&_h3]:text-xs [&_h3]:font-semibold [&_h3]:uppercase [&_h3]:tracking-wide [&_h3]:text-muted-foreground">
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm]}
                                                    components={{
                                                        table: ({ node, ...props }) => (
                                                            <div className="overflow-x-auto my-2">
                                                                <table className="min-w-full border-collapse text-xs" {...props} />
                                                            </div>
                                                        ),
                                                        thead: ({ node, ...props }) => (
                                                            <thead className="bg-primary/10" {...props} />
                                                        ),
                                                        tbody: ({ node, ...props }) => (
                                                            <tbody {...props} />
                                                        ),
                                                        tr: ({ node, ...props }) => (
                                                            <tr className="border-b border-border even:bg-secondary/20" {...props} />
                                                        ),
                                                        th: ({ node, ...props }) => (
                                                            <th className="px-3 py-1.5 text-left font-semibold text-foreground border border-border" {...props} />
                                                        ),
                                                        td: ({ node, ...props }) => (
                                                            <td className="px-3 py-1.5 border border-border text-foreground" {...props} />
                                                        ),
                                                    }}
                                                >{msg.content}</ReactMarkdown>
                                            </div>
                                        ) : (
                                            <p>{parseBold(msg.content)}</p>
                                        )}
                                    </div>
                                    {msg.role === 'user' && (
                                        <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0 mt-1 shadow-sm">
                                            <User className="w-4 h-4 text-foreground" />
                                        </div>
                                    )}
                                </motion.div>
                            ))}

                            {isTyping && (
                                <motion.div
                                    key="typing"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex gap-3 items-end"
                                >
                                    <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center shrink-0 shadow-sm">
                                        <Bot className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                                        <div className="flex gap-1 items-center h-4">
                                            <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Suggestion chips — only on new chats */}
                    {isFirstMsg && (
                        <div className="px-6 pb-3 flex flex-wrap gap-2">
                            {SUGGESTIONS.map(s => (
                                <button
                                    key={s.label}
                                    onClick={() => handleSend(s.label)}
                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border border-primary/30 bg-primary/5 hover:bg-primary/15 text-primary font-medium transition-all duration-200 hover:scale-105 hover:shadow-sm"
                                >
                                    <span>{s.icon}</span>{s.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input bar */}
                    <div className="px-4 py-3 border-t border-border bg-background/60 backdrop-blur-sm shrink-0">
                        <div className="flex items-center gap-2 bg-background rounded-full border-2 border-border shadow-md px-4 py-1 focus-within:border-primary focus-within:shadow-lg focus-within:shadow-primary/10 transition-all duration-200">
                            <input
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                                placeholder="Ask about your finances..."
                                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none py-2.5"
                            />
                            <button
                                onClick={() => handleSend()}
                                disabled={!input.trim() || isTyping}
                                className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center shrink-0 disabled:opacity-35 disabled:cursor-not-allowed hover:opacity-90 hover:scale-110 active:scale-95 transition-all duration-150 shadow-sm"
                            >
                                <Send className="w-3.5 h-3.5 text-white" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default AIChat;
