"use client";

import { useState, useMemo } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import {
  TrendingUp, TrendingDown, DollarSign, CreditCard, ArrowUpRight, ArrowDownRight,
  Search, Filter, Download, Moon, Sun, ChevronDown, ChevronUp, Plus, Edit3,
  Trash2, Eye, Shield, BarChart3, Wallet, PiggyBank, ShoppingCart, Home,
  Zap, Coffee, Car, Briefcase, Gift, Heart, Plane, Smartphone, X, Check
} from "lucide-react";

const TRANSACTIONS = [
  { id: 1, date: "2026-04-05", description: "Salary Deposit", amount: 85000, category: "Salary", type: "income" },
  { id: 2, date: "2026-04-04", description: "Grocery Store", amount: 3200, category: "Food", type: "expense" },
  { id: 3, date: "2026-04-04", description: "Netflix Subscription", amount: 649, category: "Entertainment", type: "expense" },
  { id: 4, date: "2026-04-03", description: "Electricity Bill", amount: 2100, category: "Utilities", type: "expense" },
  { id: 5, date: "2026-04-03", description: "Freelance Payment", amount: 25000, category: "Freelance", type: "income" },
  { id: 6, date: "2026-04-02", description: "Uber Ride", amount: 450, category: "Transport", type: "expense" },
  { id: 7, date: "2026-04-02", description: "Coffee Shop", amount: 280, category: "Food", type: "expense" },
  { id: 8, date: "2026-04-01", description: "Gym Membership", amount: 1500, category: "Health", type: "expense" },
  { id: 9, date: "2026-04-01", description: "Mobile Recharge", amount: 599, category: "Utilities", type: "expense" },
  { id: 10, date: "2026-03-31", description: "Book Purchase", amount: 890, category: "Shopping", type: "expense" },
  { id: 11, date: "2026-03-30", description: "Investment Returns", amount: 12000, category: "Investment", type: "income" },
  { id: 12, date: "2026-03-30", description: "Restaurant Dinner", amount: 1800, category: "Food", type: "expense" },
  { id: 13, date: "2026-03-29", description: "Internet Bill", amount: 999, category: "Utilities", type: "expense" },
  { id: 14, date: "2026-03-28", description: "Clothing Purchase", amount: 4500, category: "Shopping", type: "expense" },
  { id: 15, date: "2026-03-27", description: "Dividend Income", amount: 3500, category: "Investment", type: "income" },
  { id: 16, date: "2026-03-26", description: "Fuel", amount: 2200, category: "Transport", type: "expense" },
  { id: 17, date: "2026-03-25", description: "Health Insurance", amount: 3000, category: "Health", type: "expense" },
  { id: 18, date: "2026-03-24", description: "Gift for Friend", amount: 1200, category: "Shopping", type: "expense" },
  { id: 19, date: "2026-03-23", description: "Side Project Income", amount: 8000, category: "Freelance", type: "income" },
  { id: 20, date: "2026-03-22", description: "Flight Booking", amount: 7500, category: "Travel", type: "expense" },
];

const MONTHLY_DATA = [
  { month: "Oct", income: 95000, expenses: 42000, balance: 53000 },
  { month: "Nov", income: 88000, expenses: 51000, balance: 37000 },
  { month: "Dec", income: 110000, expenses: 68000, balance: 42000 },
  { month: "Jan", income: 92000, expenses: 45000, balance: 47000 },
  { month: "Feb", income: 98000, expenses: 39000, balance: 59000 },
  { month: "Mar", income: 133500, expenses: 30868, balance: 102632 },
];

const CATEGORY_DATA = [
  { name: "Food", value: 5280, color: "#f97316" },
  { name: "Utilities", value: 3698, color: "#06b6d4" },
  { name: "Transport", value: 2650, color: "#8b5cf6" },
  { name: "Shopping", value: 6590, color: "#ec4899" },
  { name: "Health", value: 4500, color: "#10b981" },
  { name: "Entertainment", value: 649, color: "#f59e0b" },
  { name: "Travel", value: 7500, color: "#6366f1" },
];

const CATEGORY_ICONS = {
  Food: Coffee, Transport: Car, Utilities: Zap, Shopping: Gift,
  Health: Heart, Entertainment: Smartphone, Travel: Plane, Salary: Briefcase,
  Freelance: Briefcase, Investment: TrendingUp,
};

const formatCurrency = (n) => "₹" + n.toLocaleString("en-IN");

const EMPTY_FORM = {
  description: "", amount: "", category: "Food", type: "expense",
  date: new Date().toISOString().split("T")[0],
};

const ALL_CATEGORIES = [
  "Food", "Utilities", "Transport", "Shopping", "Health",
  "Entertainment", "Travel", "Salary", "Freelance", "Investment",
];

const NAV_ITEMS = [
  { key: "dashboard", icon: BarChart3, label: "Dashboard" },
  { key: "transactions", icon: CreditCard, label: "Transactions" },
  { key: "insights", icon: TrendingUp, label: "Insights" },
];

export default function FinanceDashboard() {
  const [dark, setDark] = useState(false);
  const [role, setRole] = useState("admin");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortField, setSortField] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [showAddModal, setShowAddModal] = useState(false);
  const [transactions, setTransactions] = useState(TRANSACTIONS);
  const [editingId, setEditingId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("dashboard");
  const [form, setForm] = useState(EMPTY_FORM);

  const totalIncome = useMemo(
    () => transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const totalExpenses = useMemo(
    () => transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const balance = totalIncome - totalExpenses;
  const categories = useMemo(() => [...new Set(transactions.map(t => t.category))], [transactions]);

  const filtered = useMemo(() => {
    let list = [...transactions];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      list = list.filter(t => t.description.toLowerCase().includes(term));
    }

    if (filterType !== "all") list = list.filter(t => t.type === filterType);
    if (filterCategory !== "all") list = list.filter(t => t.category === filterCategory);

    list.sort((a, b) => {
      let va = a[sortField];
      let vb = b[sortField];

      if (sortField === "date") { va = new Date(va); vb = new Date(vb); }
      if (sortField === "amount") { va = Number(va); vb = Number(vb); }
      if (typeof va === "string") { va = va.toLowerCase(); vb = vb.toLowerCase(); }

      return sortDir === "asc" ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
    });

    return list;
  }, [transactions, searchTerm, filterType, filterCategory, sortField, sortDir]);

  function handleSort(field) {
    if (sortField === field) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  }

  function handleAddTransaction() {
    if (!form.description || !form.amount) return;

    const entry = { ...form, id: Date.now(), amount: Number(form.amount) };

    if (editingId) {
      setTransactions(prev => prev.map(t => t.id === editingId ? { ...entry, id: editingId } : t));
      setEditingId(null);
    } else {
      setTransactions(prev => [entry, ...prev]);
    }

    setForm(EMPTY_FORM);
    setShowAddModal(false);
  }

  function handleEdit(tx) {
    setForm({
      description: tx.description,
      amount: tx.amount,
      category: tx.category,
      type: tx.type,
      date: tx.date,
    });
    setEditingId(tx.id);
    setShowAddModal(true);
  }

  function handleDelete(id) {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }

  function handleExport() {
    const rows = ["Date,Description,Amount,Category,Type"];
    transactions.forEach(t => rows.push(`${t.date},${t.description},${t.amount},${t.category},${t.type}`));
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "transactions.csv";
    link.click();
  }

  const highestCategory = CATEGORY_DATA.reduce((a, b) => a.value > b.value ? a : b);
  const savingsRate = ((balance / totalIncome) * 100).toFixed(1);
  const avgDailyExpense = (totalExpenses / 30).toFixed(0);

  const bg = dark ? "#0f1117" : "#f8f9fc";
  const card = dark ? "#1a1d27" : "#ffffff";
  const cardBorder = dark ? "#2a2d3a" : "#e8eaf0";
  const text = dark ? "#e4e6ed" : "#1a1d2e";
  const textMuted = dark ? "#8b8fa3" : "#6b7084";
  const accent = "#6366f1";
  const green = "#10b981";
  const red = "#ef4444";
  const inputBg = dark ? "#22253a" : "#f1f3f9";
  const hoverBg = dark ? "#252838" : "#f5f6fa";

  const styles = {
    root: {
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: bg, color: text,
      minHeight: "100vh", display: "flex",
      transition: "all 0.3s ease",
    },
    sidebar: {
      width: sidebarOpen ? 240 : 68,
      minWidth: sidebarOpen ? 240 : 68,
      background: dark ? "#14161f" : "#1a1d2e",
      color: "#fff", padding: "20px 0",
      display: "flex", flexDirection: "column",
      transition: "all 0.3s ease",
      position: "relative", overflow: "hidden",
    },
    main: { flex: 1, padding: "24px 32px", overflowY: "auto", maxHeight: "100vh" },
    card: {
      background: card, borderRadius: 16, padding: "24px",
      border: `1px solid ${cardBorder}`, transition: "all 0.3s ease",
    },
    input: {
      background: inputBg, border: `1px solid ${cardBorder}`,
      borderRadius: 10, padding: "10px 14px",
      color: text, fontSize: 14, outline: "none",
      width: "100%", transition: "all 0.2s ease",
    },
    btn: {
      background: accent, color: "#fff", border: "none",
      borderRadius: 10, padding: "10px 20px", cursor: "pointer",
      fontSize: 14, fontWeight: 600,
      display: "flex", alignItems: "center", gap: 8,
      transition: "all 0.2s ease",
    },
    btnOutline: {
      background: "transparent", color: text,
      border: `1px solid ${cardBorder}`, borderRadius: 10,
      padding: "10px 20px", cursor: "pointer",
      fontSize: 14, fontWeight: 500,
      display: "flex", alignItems: "center", gap: 8,
      transition: "all 0.2s ease",
    },
    badge: (color) => ({
      background: color + "18", color,
      padding: "4px 12px", borderRadius: 20,
      fontSize: 12, fontWeight: 600,
    }),
  };

  function SortIcon({ field }) {
    if (sortField !== field) return <ChevronDown size={14} style={{ opacity: 0.3 }} />;
    return sortDir === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />;
  }

  const summaryCards = [
    { label: "Total Balance", value: balance, icon: Wallet, color: accent, change: "+12.5%", up: true },
    { label: "Income", value: totalIncome, icon: TrendingUp, color: green, change: "+8.2%", up: true },
    { label: "Expenses", value: totalExpenses, icon: ShoppingCart, color: red, change: "-3.1%", up: false },
    { label: "Savings Rate", value: null, display: savingsRate + "%", icon: PiggyBank, color: "#8b5cf6", change: "+5.4%", up: true },
  ];

  const tableColumns = [
    { key: "date", label: "Date" },
    { key: "description", label: "Description" },
    { key: "category", label: "Category" },
    { key: "type", label: "Type" },
    { key: "amount", label: "Amount" },
    ...(role === "admin" ? [{ key: "actions", label: "Actions" }] : []),
  ];

  const showCharts = activePage === "dashboard" || activePage === "insights";
  const showTransactions = activePage === "transactions" || activePage === "dashboard";
  const visibleTransactions = activePage === "dashboard" ? filtered.slice(0, 7) : filtered;

  return (
    <div style={styles.root}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <div style={styles.sidebar}>
        <div
          style={{ padding: "0 20px", marginBottom: 32, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
          onClick={() => setSidebarOpen(prev => !prev)}
        >
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <Wallet size={18} color="#fff" />
          </div>
          {sidebarOpen && (
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: -0.5 }}>
              FinTrack
            </span>
          )}
        </div>

        <div style={{ flex: 1 }}>
          {NAV_ITEMS.map(item => (
            <div
              key={item.key}
              onClick={() => setActivePage(item.key)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "12px 20px", cursor: "pointer",
                background: activePage === item.key ? "#ffffff15" : "transparent",
                borderRight: activePage === item.key ? "3px solid #6366f1" : "3px solid transparent",
                transition: "all 0.2s ease", marginBottom: 2,
              }}
            >
              <item.icon size={20} style={{ opacity: activePage === item.key ? 1 : 0.5, flexShrink: 0 }} />
              {sidebarOpen && (
                <span style={{
                  fontSize: 14,
                  fontWeight: activePage === item.key ? 600 : 400,
                  opacity: activePage === item.key ? 1 : 0.7,
                }}>
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>

        <div style={{ padding: "16px 20px", borderTop: "1px solid #ffffff15" }}>
          {sidebarOpen && (
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.2, opacity: 0.4, marginBottom: 8 }}>
              Role
            </div>
          )}
          <div style={{ display: "flex", background: "#ffffff12", borderRadius: 10, padding: 3, gap: 2 }}>
            {["admin", "viewer"].map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  flex: 1, padding: "8px 0", border: "none", borderRadius: 8,
                  cursor: "pointer", fontSize: 12, fontWeight: 600,
                  background: role === r ? "#6366f1" : "transparent",
                  color: role === r ? "#fff" : "#ffffff80",
                  textTransform: "capitalize", transition: "all 0.2s ease",
                }}
              >
                {sidebarOpen
                  ? (r === "admin" ? "Admin" : "Viewer")
                  : (r === "admin" ? <Shield size={14} /> : <Eye size={14} />)
                }
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.main}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: -0.8,
            }}>
              {activePage === "dashboard" ? "Dashboard" : activePage === "transactions" ? "Transactions" : "Insights"}
            </h1>
            <p style={{ color: textMuted, fontSize: 14, margin: "4px 0 0" }}>
              {role === "admin" ? "Full access · Admin" : "View only · Viewer"} · April 2026
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button onClick={() => setDark(d => !d)} style={{ ...styles.btnOutline, padding: 10, borderRadius: "50%" }}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {role === "admin" && (
              <button
                style={styles.btn}
                onClick={() => { setForm(EMPTY_FORM); setEditingId(null); setShowAddModal(true); }}
              >
                <Plus size={16} /> Add Transaction
              </button>
            )}
          </div>
        </div>

        {showCharts && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 28 }}>
              {summaryCards.map((c, i) => (
                <div key={i} style={{ ...styles.card, position: "relative", overflow: "hidden" }}>
                  <div style={{
                    position: "absolute", top: -20, right: -20,
                    width: 80, height: 80, borderRadius: "50%",
                    background: c.color + "10",
                  }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 12,
                      background: c.color + "15",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <c.icon size={20} color={c.color} />
                    </div>
                    <span style={{ ...styles.badge(c.up ? green : red), display: "flex", alignItems: "center", gap: 3 }}>
                      {c.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{c.change}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, color: textMuted, marginBottom: 4 }}>{c.label}</div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, fontWeight: 700, letterSpacing: -1 }}>
                    {c.display || formatCurrency(c.value)}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16, marginBottom: 28 }}>
              <div style={styles.card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                  <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Income vs Expenses</h3>
                  <span style={{ fontSize: 12, color: textMuted }}>Last 6 months</span>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={MONTHLY_DATA}>
                    <defs>
                      <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={green} stopOpacity={0.3} />
                        <stop offset="100%" stopColor={green} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={red} stopOpacity={0.2} />
                        <stop offset="100%" stopColor={red} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={cardBorder} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: textMuted }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: textMuted }} axisLine={false} tickLine={false} tickFormatter={v => "₹" + (v / 1000) + "k"} />
                    <Tooltip
                      contentStyle={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 10, fontSize: 13 }}
                      formatter={(v) => formatCurrency(v)}
                    />
                    <Area type="monotone" dataKey="income" stroke={green} fill="url(#gIncome)" strokeWidth={2.5} dot={false} />
                    <Area type="monotone" dataKey="expenses" stroke={red} fill="url(#gExpense)" strokeWidth={2.5} dot={false} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={styles.card}>
                <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600 }}>Spending Breakdown</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                      {CATEGORY_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip
                      formatter={(v) => formatCurrency(v)}
                      contentStyle={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 10, fontSize: 13 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 8 }}>
                  {CATEGORY_DATA.map((c, i) => (
                    <span key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: textMuted }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: c.color }} />
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {activePage === "insights" && (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 28 }}>
                  <div style={{ ...styles.card, borderLeft: `4px solid ${accent}` }}>
                    <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Highest Spending Category</div>
                    <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{highestCategory.name}</div>
                    <div style={{ fontSize: 14, color: textMuted, marginTop: 4 }}>{formatCurrency(highestCategory.value)} this month</div>
                  </div>
                  <div style={{ ...styles.card, borderLeft: `4px solid ${green}` }}>
                    <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Average Daily Expense</div>
                    <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{formatCurrency(Number(avgDailyExpense))}</div>
                    <div style={{ fontSize: 14, color: textMuted, marginTop: 4 }}>Based on last 30 days</div>
                  </div>
                  <div style={{ ...styles.card, borderLeft: "4px solid #f59e0b" }}>
                    <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Monthly Comparison</div>
                    <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: green }}>Expenses ↓ 23%</div>
                    <div style={{ fontSize: 14, color: textMuted, marginTop: 4 }}>vs previous month</div>
                  </div>
                </div>

                <div style={{ ...styles.card, marginBottom: 28 }}>
                  <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 600 }}>Monthly Savings</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={MONTHLY_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke={cardBorder} />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: textMuted }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: textMuted }} axisLine={false} tickLine={false} tickFormatter={v => "₹" + (v / 1000) + "k"} />
                      <Tooltip
                        contentStyle={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 10, fontSize: 13 }}
                        formatter={(v) => formatCurrency(v)}
                      />
                      <Bar dataKey="balance" fill={accent} radius={[6, 6, 0, 0]} barSize={40} name="Savings" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
          </>
        )}

        {showTransactions && (
          <div style={styles.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>
                {activePage === "dashboard" ? "Recent Transactions" : "All Transactions"}
              </h3>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ position: "relative" }}>
                  <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: textMuted }} />
                  <input
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    style={{ ...styles.input, paddingLeft: 36, width: 180 }}
                  />
                </div>
                <select
                  value={filterType}
                  onChange={e => setFilterType(e.target.value)}
                  style={{ ...styles.input, width: "auto", cursor: "pointer", appearance: "auto" }}
                >
                  <option value="all">All Types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
                <select
                  value={filterCategory}
                  onChange={e => setFilterCategory(e.target.value)}
                  style={{ ...styles.input, width: "auto", cursor: "pointer", appearance: "auto" }}
                >
                  <option value="all">All Categories</option>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <button style={styles.btnOutline} onClick={handleExport}>
                  <Download size={14} /> Export
                </button>
              </div>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
                <thead>
                  <tr>
                    {tableColumns.map(col => (
                      <th
                        key={col.key}
                        onClick={() => col.key !== "actions" && handleSort(col.key)}
                        style={{
                          textAlign: col.key === "amount" ? "right" : "left",
                          padding: "12px 16px", fontSize: 12,
                          fontWeight: 600, color: textMuted,
                          textTransform: "uppercase", letterSpacing: 0.8,
                          borderBottom: `2px solid ${cardBorder}`,
                          cursor: col.key !== "actions" ? "pointer" : "default",
                          userSelect: "none", whiteSpace: "nowrap",
                        }}
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                          {col.label}
                          {col.key !== "actions" && <SortIcon field={col.key} />}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visibleTransactions.map(tx => {
                    const categoryColor = CATEGORY_DATA.find(c => c.name === tx.category)?.color || accent;
                    return (
                      <tr
                        key={tx.id}
                        style={{ transition: "background 0.15s" }}
                        onMouseEnter={e => e.currentTarget.style.background = hoverBg}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                      >
                        <td style={{ padding: "14px 16px", borderBottom: `1px solid ${cardBorder}`, fontSize: 14, color: textMuted, whiteSpace: "nowrap" }}>
                          {new Date(tx.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                        </td>
                        <td style={{ padding: "14px 16px", borderBottom: `1px solid ${cardBorder}`, fontSize: 14, fontWeight: 500 }}>
                          {tx.description}
                        </td>
                        <td style={{ padding: "14px 16px", borderBottom: `1px solid ${cardBorder}` }}>
                          <span style={styles.badge(categoryColor)}>{tx.category}</span>
                        </td>
                        <td style={{ padding: "14px 16px", borderBottom: `1px solid ${cardBorder}` }}>
                          <span style={styles.badge(tx.type === "income" ? green : red)}>
                            {tx.type === "income" ? "Income" : "Expense"}
                          </span>
                        </td>
                        <td style={{
                          padding: "14px 16px", borderBottom: `1px solid ${cardBorder}`,
                          textAlign: "right", fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 600, fontSize: 14,
                          color: tx.type === "income" ? green : red,
                        }}>
                          {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                        </td>
                        {role === "admin" && (
                          <td style={{ padding: "14px 16px", borderBottom: `1px solid ${cardBorder}` }}>
                            <div style={{ display: "flex", gap: 6 }}>
                              <button
                                onClick={() => handleEdit(tx)}
                                style={{ background: "transparent", border: "none", cursor: "pointer", color: textMuted, padding: 4, borderRadius: 6 }}
                              >
                                <Edit3 size={15} />
                              </button>
                              <button
                                onClick={() => handleDelete(tx.id)}
                                style={{ background: "transparent", border: "none", cursor: "pointer", color: red, padding: 4, borderRadius: 6 }}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: "48px 0", color: textMuted }}>
                  <Search size={40} style={{ opacity: 0.3, marginBottom: 12 }} />
                  <div style={{ fontSize: 15, fontWeight: 500 }}>No transactions found</div>
                  <div style={{ fontSize: 13, marginTop: 4 }}>Try adjusting your filters or search term</div>
                </div>
              )}
            </div>

            {activePage === "dashboard" && filtered.length > 7 && (
              <div style={{ textAlign: "center", marginTop: 16 }}>
                <button onClick={() => setActivePage("transactions")} style={{ ...styles.btnOutline, margin: "0 auto" }}>
                  View All Transactions
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {showAddModal && (
        <div
          style={{
            position: "fixed", inset: 0, background: "#00000060",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 1000, backdropFilter: "blur(4px)",
          }}
          onClick={() => setShowAddModal(false)}
        >
          <div style={{ ...styles.card, width: 440, maxWidth: "90vw", position: "relative" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>
                {editingId ? "Edit" : "Add"} Transaction
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                style={{ background: "transparent", border: "none", cursor: "pointer", color: textMuted, padding: 4 }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: textMuted, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  Description
                </label>
                <input
                  style={styles.input}
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="e.g., Grocery Store"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: textMuted, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Amount (₹)
                  </label>
                  <input
                    style={styles.input}
                    type="number"
                    value={form.amount}
                    onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                    placeholder="0"
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: textMuted, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Date
                  </label>
                  <input
                    style={styles.input}
                    type="date"
                    value={form.date}
                    onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: textMuted, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Type
                  </label>
                  <select
                    style={{ ...styles.input, cursor: "pointer", appearance: "auto" }}
                    value={form.type}
                    onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: textMuted, display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Category
                  </label>
                  <select
                    style={{ ...styles.input, cursor: "pointer", appearance: "auto" }}
                    value={form.category}
                    onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  >
                    {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <button
                style={{ ...styles.btn, justifyContent: "center", marginTop: 8, padding: "12px 20px" }}
                onClick={handleAddTransaction}
              >
                <Check size={16} /> {editingId ? "Update" : "Add"} Transaction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}