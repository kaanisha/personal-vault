import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

export default function Dashboard({ transactions }) {
  const stats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const balance = income - expense;
    return { income, expense, balance };
  }, [transactions]);

  const fmt = (n) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  const pieData = [
    { name: "Income", value: stats.income },
    { name: "Expense", value: stats.expense },
  ];

  // Build last 6 months bar data
  const barData = useMemo(() => {
    const months = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toLocaleString("default", { month: "short", year: "2-digit" });
      months[key] = { month: key, income: 0, expense: 0 };
    }
    transactions.forEach((t) => {
      const d = new Date(t.created_at);
      const key = d.toLocaleString("default", { month: "short", year: "2-digit" });
      if (months[key]) {
        months[key][t.type] += Number(t.amount);
      }
    });
    return Object.values(months);
  }, [transactions]);

  return (
    <div className="dashboard">
      {/* Stats Cards */}
      <div className="stats-grid">
        <div className={`stat-card stat-balance ${stats.balance >= 0 ? "positive" : "negative"}`}>
          <span className="stat-label">Net Balance</span>
          <span className="stat-amount">{fmt(stats.balance)}</span>
          <span className="stat-sub">{stats.balance >= 0 ? "You're doing great!" : "Watch your spending"}</span>
        </div>
        <div className="stat-card stat-income">
          <span className="stat-label">Total Income</span>
          <span className="stat-amount">{fmt(stats.income)}</span>
          <span className="stat-sub">{transactions.filter((t) => t.type === "income").length} transactions</span>
        </div>
        <div className="stat-card stat-expense">
          <span className="stat-label">Total Expenses</span>
          <span className="stat-amount">{fmt(stats.expense)}</span>
          <span className="stat-sub">{transactions.filter((t) => t.type === "expense").length} transactions</span>
        </div>
      </div>

      {/* Charts */}
      {transactions.length > 0 && (
        <div className="charts-grid">
          <div className="chart-card">
            <h3 className="chart-title">Income vs Expense</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  <Cell fill="#4ade80" />
                  <Cell fill="#f87171" />
                </Pie>
                <Tooltip
                  formatter={(v) => fmt(v)}
                  contentStyle={{ background: "#1a1f2e", border: "1px solid #2d3548", borderRadius: "8px", color: "#e2e8f0" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-legend">
              <span className="legend-dot income-dot" /> Income
              <span className="legend-dot expense-dot" /> Expense
            </div>
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Last 6 Months</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} barGap={4} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3548" />
                <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v >= 1000 ? (v / 1000).toFixed(0) + "k" : v}`} />
                <Tooltip
                  formatter={(v) => fmt(v)}
                  contentStyle={{ background: "#1a1f2e", border: "1px solid #2d3548", borderRadius: "8px", color: "#e2e8f0" }}
                />
                <Bar dataKey="income" fill="#4ade80" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#f87171" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
