import { useState } from 'react';
import { motion } from 'framer-motion';
import { useBudget } from '@/contexts/BudgetContext';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/types/budget';
import { TrendingUp, TrendingDown, Wallet, CreditCard, PiggyBank, Sparkles, ArrowRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { formatAmount, totalIncome, totalExpenses, balance, categorySpending, expenses } = useBudget();
    const navigate = useNavigate();
    const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : '0';

    const pieData = Object.entries(categorySpending).map(([name, value]) => ({
        name, value, color: CATEGORY_COLORS[name] || '#888',
    }));

    const topCategory = Object.entries(categorySpending).sort((a, b) => b[1] - a[1])[0];
    const recentExpenses = expenses.slice(0, 5);

    // Build pool of all possible insights from real data
    const buildInsightPool = () => {
        const pool = [];
        const sorted = Object.entries(categorySpending).sort((a, b) => b[1] - a[1]);
        const [topCat, topAmt] = sorted[0] || [];
        const [, secondAmt] = sorted[1] || [];
        const numExpenses = expenses.length;
        const avgExpense = numExpenses > 0 ? totalExpenses / numExpenses : 0;
        const now = new Date();
        const dayOfMonth = now.getDate();
        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        const projectedSpend = dayOfMonth > 0 ? (totalExpenses / dayOfMonth) * daysInMonth : 0;
        const numCategories = sorted.length;

        // Always-relevant insights
        if (topCat) pool.push(`Your top spending is **${topCat}** at ${formatAmount(topAmt)} — that's ${totalExpenses > 0 ? Math.round((topAmt / totalExpenses) * 100) : 0}% of your total expenses.`);
        if (balance > 0) pool.push(`You're saving **${savingsRate}%** of your income this month. Keep it up! 🎉`);
        if (balance < 0) pool.push(`⚠️ You're overspending by **${formatAmount(Math.abs(balance))}**. Try cutting back on ${topCat || 'expenses'}.`);
        if (balance === 0 && totalIncome > 0) pool.push(`Your income and expenses are perfectly balanced this month — consider saving some!`);
        if (topCat && topAmt > 0) pool.push(`💡 Cutting **${topCat}** by just 10% would save you **${formatAmount(topAmt * 0.1)}** this month.`);
        if (sorted.length >= 2) pool.push(`Your 2nd biggest expense is **${sorted[1][0]}** at ${formatAmount(sorted[1][1])}. ${sorted[1][1] > sorted[0][1] * 0.7 ? 'Close to your top category!' : 'Consider setting a combined budget goal.'}`);
        if (projectedSpend > 0) pool.push(`📈 At your current pace, you'll spend **${formatAmount(projectedSpend)}** by end of month.`);
        if (numExpenses > 0) pool.push(`You've logged **${numExpenses} expense${numExpenses > 1 ? 's' : ''}** this month with an average of **${formatAmount(avgExpense)}** each.`);
        if (numCategories >= 3) pool.push(`Your spending spans **${numCategories} categories** this month — diversification is good for budget awareness.`);
        if (numCategories <= 2 && numCategories > 0) pool.push(`All your spending is concentrated in just **${numCategories} categor${numCategories === 1 ? 'y' : 'ies'}** — try tracking more categories for better insight.`);
        if (totalIncome === 0) pool.push(`No income recorded yet this month. Add income sources to track your savings rate.`);
        if (totalExpenses === 0) pool.push(`✨ No expenses recorded this month yet — great start! Add expenses to see insights.`);

        // Fallback generics if pool is too small
        const generics = [
            `💡 The 50/30/20 rule: spend 50% on needs, 30% on wants, save 20%. Your current savings rate is **${savingsRate}%**.`,
            `🏦 Building a 3-6 month emergency fund is a key financial milestone. How's yours going?`,
            `📊 Review your subscriptions monthly — **recurring charges** are easy to forget and can add up fast.`,
        ];
        while (pool.length < 3) pool.push(...generics);

        return pool;
    };

    // Pick 3 random insights on mount — changes every refresh
    const [insights] = useState(() => {
        const pool = buildInsightPool();
        // Fisher-Yates shuffle then take 3
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        return pool.slice(0, 3);
    });

    // Helper: parse **bold** markers → keyed JSX
    const parseBold = (text) => {
        const parts = String(text).split(/\*\*(.*?)\*\*/g);
        return parts.map((p, i) =>
            i % 2 === 1 ? <strong key={i} className="font-semibold">{p}</strong> : <span key={i}>{p}</span>
        );
    };

    const INSIGHT_PALETTE = [
        { bg: 'rgba(26,158,138,0.18)', border: 'rgba(26,158,138,0.35)', numBg: '#1a9e8a', numColor: '#fff' },
        { bg: 'rgba(108,95,212,0.18)', border: 'rgba(108,95,212,0.35)', numBg: '#6c5fd4', numColor: '#fff' },
        { bg: 'rgba(245,182,74,0.18)', border: 'rgba(245,182,74,0.35)', numBg: '#f5b64a', numColor: '#000' },
    ];

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
            <div className="text-center mb-8">
                <p className="text-muted-foreground text-sm mb-1">Total Balance</p>
                <h1 className="text-5xl font-bold tracking-tight text-gradient">{formatAmount(balance)}</h1>
                <p className="text-muted-foreground text-sm mt-2">February 2026</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="glass-card p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full gradient-income flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Income</p>
                        <p className="text-xl font-semibold text-income">{formatAmount(totalIncome)}</p>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="glass-card p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full gradient-expense flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Expenses</p>
                        <p className="text-xl font-semibold text-expense">{formatAmount(totalExpenses)}</p>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="glass-card p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
                        <PiggyBank className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Savings Rate</p>
                        <p className="text-xl font-semibold text-primary">{savingsRate}%</p>
                    </div>
                </motion.div>
            </div>

            {/* AI Insights + Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
                    className="glass-card p-6 bg-gradient-to-br from-primary/5 to-accent/5">
                    <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <h2 className="text-lg font-semibold">AI Insights</h2>
                    </div>
                    <div className="space-y-3">
                        {insights.map((insight, i) => {
                            const pal = INSIGHT_PALETTE[i % INSIGHT_PALETTE.length];
                            return (
                                <div key={i} className="flex items-start gap-3 p-3 rounded-xl border"
                                    style={{ background: pal.bg, borderColor: pal.border }}>
                                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold"
                                        style={{ background: pal.numBg, color: pal.numColor }}>
                                        {i + 1}
                                    </div>
                                    <p className="text-sm text-foreground leading-relaxed">{parseBold(insight)}</p>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
                    className="glass-card p-6">
                    <h2 className="text-lg font-semibold mb-4">Spending Breakdown</h2>
                    {pieData.length > 0 ? (
                        <div className="flex items-center gap-4">
                            <div className="w-40 h-40">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart style={{ outline: 'none' }}>
                                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={35} outerRadius={65} paddingAngle={3} dataKey="value" style={{ outline: 'none' }}>
                                            {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex-1 space-y-2">
                                {pieData.slice(0, 5).map(d => (
                                    <div key={d.name} className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                                            <span className="text-muted-foreground">{d.name}</span>
                                        </div>
                                        <span className="font-medium">{formatAmount(d.value)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <p className="text-muted-foreground text-sm">No expenses yet this month.</p>
                    )}
                </motion.div>
            </div>

            {/* Recent Expenses */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Recent Expenses</h2>
                    <button onClick={() => navigate('/expenses')} className="text-sm text-primary flex items-center gap-1 hover:underline">
                        View all <ArrowRight className="w-3 h-3" />
                    </button>
                </div>
                <div className="space-y-3">
                    {recentExpenses.map((e, idx) => (
                        <div key={String(e._id || e.id || idx)} className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors">
                            <div className="flex items-center gap-3">
                                <span className="text-xl">{CATEGORY_ICONS[e.category]}</span>
                                <div>
                                    <p className="text-sm font-medium">{e.note}</p>
                                    <p className="text-xs text-muted-foreground">{e.category} · {e.date}</p>
                                </div>
                            </div>
                            <span className="font-semibold text-expense">-{formatAmount(e.amount)}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Dashboard;
