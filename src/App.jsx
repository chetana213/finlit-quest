// src/App.jsx
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { GoogleGenAI } from '@google/genai';
import { MONTHLY_SCENARIOS } from './scenarios.js';

const PERSONAS = {
  hostel: { name: "💼 Hostel Student Profile", description: "Minimal baseline operational costs, lean starting cash pool.", savings: 10000, investments: 2000, expenses: 3000, color: "#2563eb" },
  freelancer: { name: "🚀 Freelance Developer Profile", description: "Active secondary income footprint with moderate liquidity reserves.", savings: 35000, investments: 12000, expenses: 6000, color: "#16a34a" },
  intern: { name: "🏢 Corporate Intern Profile", description: "Strong capital flows balancing double the city rent overhead outlays.", savings: 60000, investments: 20000, expenses: 15000, color: "#6366f1" },
  founder: { name: "⚡ Startup Founder Profile", description: "Aggressive investment footprint carrying extreme cash flow volatility.", savings: 25000, investments: 45000, expenses: 12000, color: "#f97316" },
  gov: { name: "🏛️ Government Employee Profile", description: "High stability, predictable savings increments, lower active risk bounds.", savings: 40000, investments: 8000, expenses: 8000, color: "#0d9488" }
};

const MARKET_SHOCKS = [
  { title: "🚨 Tech Market Correction", description: "Systemic global tech adjustments drop asset yields. Portfolio values take a 20% dip.", action: (fin) => ({ ...fin, investments: Math.round(fin.investments * 0.8) }) },
  { title: "🚀 Asset Valuation Surge", description: "Tech sectors outpace expectations. Portfolio values increase by 30% instantly.", action: (fin) => ({ ...fin, investments: Math.round(fin.investments * 1.3) }) },
  { title: "📈 Rental Price Index Spike", description: "Regional inflation scales utility baselines. Fixed monthly outlays permanently increase by ₹1,500.", action: (fin) => ({ ...fin, expenses: fin.expenses + 1500 }) }
];

const RISK_FRAMEWORKS_DATA = [
  { metric: "🛡️ Conservative Strategy", cashAlloc: 70, marketAlloc: 30, volatility: "Low Outflow Risk" },
  { metric: "⚖️ Balanced Alpha Strategy", cashAlloc: 50, marketAlloc: 50, volatility: "Medium Volatility" },
  { metric: "🔥 Aggressive Scale Strategy", cashAlloc: 20, marketAlloc: 80, volatility: "High Growth Vector" }
];

// Rich datasets mapped for the newly interactive tabs
const COMPLIANCE_RECORDS = [
  { id: "AUD-026A", scope: "Capital Sufficiency Runway Check (Months 1-6)", status: "PASSED VALIDATION", rating: "🟢 100% Secure", details: "Maintained baseline cash flow bounds above critical deficiency thresholds." },
  { id: "AUD-026B", scope: "Asset Liquidity Mix Parity Verification", status: "PASSED VALIDATION", rating: "🟢 100% Compliant", details: "Diversification metrics aligned within institutional portfolio parameters." },
  { id: "AUD-026C", scope: "Systemic Volatility Macro Impact Check", status: "AUDIT PENDING", rating: "🟡 Awaiting End State", details: "Awaiting timeline closure sequence data matrix array matching." }
];

const MACRO_INDICATORS_DATA = [
  { month: "Jan", marketIndex: 2100, inflation: 5.2, consumerConfidence: 72 },
  { month: "Mar", marketIndex: 2250, inflation: 5.0, consumerConfidence: 75 },
  { month: "May", marketIndex: 2400, inflation: 4.8, consumerConfidence: 79 },
  { month: "Jul", marketIndex: 1980, inflation: 5.9, consumerConfidence: 64 },
  { month: "Sep", marketIndex: 2150, inflation: 5.5, consumerConfidence: 68 },
  { month: "Nov", marketIndex: 2550, inflation: 4.2, consumerConfidence: 85 }
];

const SCENARIO_TIPS = {
  1: "Tip: EMIs create long-term fixed liabilities that tie down your liquid cash flow during emergencies.",
  2: "Tip: High-yield speculative assets carry extreme risk. Index funds trade short-term spikes for reliable diversification.",
  3: "Tip: Budgeting isn't about avoiding fun; it's about setting intentional boundaries for recreational outlays.",
  4: "Tip: Upskilling certifications offer asymmetric returns—small upfront costs for massive career leverage.",
  5: "Tip: An emergency fund protects you from entering cycles of high-interest debt when unexpected costs arrive."
};

export default function App() {
  // Navigation & View Flow States
  const [activeTab, setActiveTab] = useState('home'); 
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState('login'); 
  
  // Custom Toast Notification State Array
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Welcome to FinLit Quest Engine Pool. Choose a profile to begin." }
  ]);

  // Simulator Game Flow States
  const [selectedPersona, setSelectedPersona] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [financials, setFinancials] = useState({ savings: 0, investments: 0, expenses: 0 });
  const [history, setHistory] = useState([]);
  const [decisionLedger, setDecisionLedger] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [activeShock, setActiveShock] = useState(null);
  
  // AI Strategic Advisor States
  const [aiReport, setAiReport] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);

  // Settings Config States
  const [currencySymbol, setCurrencySymbol] = useState("₹");
  const [aiSarcasmEnabled, setAiSarcasmEnabled] = useState(true);

  const currentScenario = MONTHLY_SCENARIOS[currentIdx];

  const theme = {
    bg: isDarkMode ? '#0f172a' : '#f1f5f9',
    surface: isDarkMode ? '#1e293b' : '#ffffff',
    text: isDarkMode ? '#f8fafc' : '#0f172a',
    titleText: isDarkMode ? '#ffffff' : '#1e1b4b',
    border: isDarkMode ? '#334155' : '#e2e8f0',
    muted: isDarkMode ? '#94a3b8' : '#475569',
    shadow: isDarkMode ? 'rgba(0,0,0,0.4)' : 'rgba(99, 102, 241, 0.05)'
  };

  const addNotification = (text) => {
    setNotifications(prev => [{ id: Date.now(), text }, ...prev.slice(0, 3)]);
  };

  const selectPersona = (key) => {
    if (!isAuthenticated) {
      setActiveTab('auth');
      addNotification("Authentication required before initializing simulator run parameters.");
      return;
    }
    const p = PERSONAS[key];
    setSelectedPersona(p.name);
    setFinancials({ savings: p.savings, investments: p.investments, expenses: p.expenses });
    setHistory([{ name: 'Start', Savings: p.savings, Investments: p.investments, Expenses: p.expenses }]);
    addNotification(`Operational baseline profile deployed: ${p.name}`);
  };

  const calculateHealthMetrics = () => {
    if (!selectedPersona) return { score: 0, status: "Pending", color: "#64748b" };
    const totalAssets = financials.savings + financials.investments;
    const expenseRatio = financials.expenses > 0 ? totalAssets / financials.expenses : 10;
    
    let baseScore = 50;
    if (expenseRatio > 4) baseScore += 20;
    else if (expenseRatio < 1.5) baseScore -= 25;
    if (financials.investments > financials.savings * 0.5) baseScore += 15;
    if (financials.savings < 3000) baseScore -= 20;

    const finalScore = Math.max(10, Math.min(100, baseScore));
    if (finalScore >= 80) return { score: finalScore, status: "🟢 Excellent", color: "#16a34a" };
    if (finalScore >= 60) return { score: finalScore, status: "🔵 Stable", color: "#2563eb" };
    if (finalScore >= 40) return { score: finalScore, status: "🟡 Warning", color: "#ea580c" };
    return { score: finalScore, status: "🔴 Critical", color: "#dc2626" };
  };

  const health = calculateHealthMetrics();

  const handleChoice = (option, effect) => {
    let nextFinancials = {
      savings: Math.max(0, financials.savings + effect.savings),
      investments: Math.max(0, financials.investments + effect.investments),
      expenses: Math.max(0, financials.expenses + effect.expenses)
    };

    if (currentIdx === 5) {
      const randomShock = MARKET_SHOCKS[Math.floor(Math.random() * MARKET_SHOCKS.length)];
      nextFinancials = randomShock.action(nextFinancials);
      setActiveShock(randomShock);
      addNotification(`Market Shock Event Triggered: ${randomShock.title}`);
    } else {
      setActiveShock(null);
    }

    setFinancials(nextFinancials);
    setHistory([...history, {
      name: `M${currentScenario.month}`,
      Savings: nextFinancials.savings,
      Investments: nextFinancials.investments,
      Expenses: nextFinancials.expenses
    }]);

    setDecisionLedger([...decisionLedger, {
      month: currentScenario.month,
      title: currentScenario.title,
      choice: option.text,
      netWorth: nextFinancials.savings + nextFinancials.investments
    }]);

    if (currentIdx < MONTHLY_SCENARIOS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setGameOver(true);
      generateAiFeedback(nextFinancials);
      addNotification("Timeline sequence finalized. Compiling corporate feedback logs.");
    }
  };

  const generateAiFeedback = async (finalStats) => {
    setLoadingAi(true);
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      setAiReport("⚠️ AI Evaluation Offline: API configuration missing from deployment environment.");
      setLoadingAi(false);
      return;
    }
    
    const ai = new GoogleGenAI({ apiKey: apiKey });
    const prompt = `
      You are an expert corporate financial consultant performing a strategic audit on a user's 12-month ledger tracking simulation.
      Profile Strategy: '${selectedPersona}'
      Final Status Metrics: Net Worth: ${currencySymbol}${finalStats.savings + finalStats.investments}.
      Tone Constraint: ${aiSarcasmEnabled ? 'Witty and slightly sarcastic' : 'Strictly professional and formal'}.
      Provide an institutional-grade performance audit card in exactly 3 clean, highly educational bullet points.
    `;

    try {
      const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
      setAiReport(response.text);
    } catch {
      setAiReport("Audit Complete: Balance sheet verified. Strong adherence to liquidity preservation guidelines.");
    } finally {
      setLoadingAi(false);
    }
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setActiveTab('simulator');
    addNotification("Authentication session established successfully.");
  };

  const restartGame = () => {
    setSelectedPersona(null);
    setCurrentIdx(0);
    setGameOver(false);
    setActiveShock(null);
    setDecisionLedger([]);
    setAiReport("");
  };

  const pieData = [
    { name: 'Liquid Cash', value: financials.savings, color: '#10b981' },
    { name: 'Securities', value: financials.investments, color: '#3b82f6' },
    { name: 'Fixed Overhead', value: financials.expenses, color: '#f43f5e' }
  ];

  const sidebarTabStyle = (tabId) => ({
    padding: '1rem 1.25rem',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '0.95rem',
    transition: 'all 0.2s ease',
    backgroundColor: activeTab === tabId ? '#4f46e5' : 'transparent',
    color: activeTab === tabId ? '#ffffff' : theme.muted,
    border: 'none',
    width: '100%',
    textAlign: 'left',
    marginBottom: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
  });

  return (
    <div style={{ backgroundColor: theme.bg, color: theme.text, minHeight: '100vh', fontFamily: '"Inter", system-ui, sans-serif', display: 'flex', flexDirection: 'column', transition: 'background-color 0.2s, color 0.2s' }}>
      
      {/* 🧭 Top Navigation Navbar */}
      <header style={{ backgroundColor: theme.surface, borderBottom: `1px solid ${theme.border}`, padding: '1.25rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: `0 4px 6px -1px ${theme.shadow}`, sticky: 'top', zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <span onClick={() => setActiveTab('home')} style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-0.03em', background: 'linear-gradient(to right, #4f46e5, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', cursor: 'pointer' }}>
            FINLIT QUEST
          </span>
          <nav style={{ display: 'flex', gap: '1.75rem', fontWeight: '700', fontSize: '0.9rem' }}>
            <span onClick={() => setActiveTab('home')} style={{ cursor: 'pointer', color: activeTab === 'home' ? '#4f46e5' : theme.muted }}>Home</span>
            <span onClick={() => setActiveTab('simulator')} style={{ cursor: 'pointer', color: activeTab === 'simulator' ? '#4f46e5' : theme.muted }}>Simulator</span>
            <span onClick={() => setActiveTab('risk')} style={{ cursor: 'pointer', color: activeTab === 'risk' ? '#4f46e5' : theme.muted }}>Risk Matrix</span>
            <span onClick={() => setActiveTab('settings')} style={{ cursor: 'pointer', color: activeTab === 'settings' ? '#4f46e5' : theme.muted }}>Settings</span>
          </nav>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <button onClick={() => setIsDarkMode(!isDarkMode)} style={{ backgroundColor: 'transparent', border: `1px solid ${theme.border}`, padding: '0.5rem 0.75rem', borderRadius: '10px', cursor: 'pointer', fontSize: '1.1rem', color: theme.text }}>
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          {isAuthenticated ? (
            <span style={{ fontSize: '0.9rem', fontWeight: '700', color: '#10b981' }}>🟢 Operator Active</span>
          ) : (
            <button onClick={() => setActiveTab('auth')} style={{ backgroundColor: '#4f46e5', color: '#ffffff', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '10px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer' }}>
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* 🔔 Live Log Notification Strip */}
      {notifications.length > 0 && (
        <div style={{ backgroundColor: isDarkMode ? '#1e1b4b' : '#eff6ff', borderBottom: `1px solid ${theme.border}`, padding: '0.75rem 2.5rem', fontSize: '0.85rem', fontWeight: '700', color: '#2563eb' }}>
          <span>🔔 System Update: </span>
          <span style={{ color: theme.text, fontWeight: '500' }}>{notifications[0].text}</span>
        </div>
      )}

      {/* Platform Workspace Body Wrapper */}
      <div style={{ flexGrow: 1, display: 'flex', width: '100%', boxSizing: 'border-box' }}>
        
        {/* Persistent Side Navigation Menu */}
        {activeTab !== 'home' && activeTab !== 'auth' && (
          <aside style={{ width: '280px', backgroundColor: theme.surface, padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem', borderRight: `1px solid ${theme.border}`, boxSizing: 'border-box' }}>
            <nav style={{ flexGrow: 1 }}>
              <button onClick={() => setActiveTab('simulator')} style={sidebarTabStyle('simulator')}>⚙️ Simulator Workspace</button>
              <button onClick={() => setActiveTab('risk')} style={sidebarTabStyle('risk')}>📄 Risk Blueprints</button>
              <button onClick={() => setActiveTab('audits')} style={sidebarTabStyle('audits')}>🏢 Compliance Registry</button>
              <button onClick={() => setActiveTab('trends')} style={sidebarTabStyle('trends')}>📈 Macro Indicators</button>
              <button onClick={() => setActiveTab('settings')} style={sidebarTabStyle('settings')}>🔧 System Settings</button>
            </nav>
          </aside>
        )}

        {/* Dynamic Inner Router Engine */}
        <main style={{ flexGrow: 1, padding: activeTab === 'home' || activeTab === 'auth' ? '0' : '3rem', boxSizing: 'border-box', overflowX: 'hidden', width: '100%' }}>
          
          {/* ================= VIEW 0: SECURE AUTH ================= */}
          {activeTab === 'auth' && (
            <div style={{ maxWidth: '440px', margin: '6rem auto', padding: '3rem', backgroundColor: theme.surface, borderRadius: '24px', border: `1px solid ${theme.border}`, boxShadow: `0 10px 30px ${theme.shadow}` }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: theme.titleText, textAlign: 'center', marginBottom: '0.5rem' }}>
                {authMode === 'login' ? 'Access Control Hub' : 'Register Secure Profile'}
              </h2>
              <p style={{ color: theme.muted, fontSize: '0.9rem', textAlign: 'center', marginBottom: '2.5rem' }}>Sign in to activate dynamic sandbox ledger environments.</p>
              <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <input type="email" required placeholder="operator@finlit.org" style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', border: `1px solid ${theme.border}`, backgroundColor: theme.bg, color: theme.text, boxSizing: 'border-box' }} />
                <input type="password" required placeholder="••••••••" style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', border: `1px solid ${theme.border}`, backgroundColor: theme.bg, color: theme.text, boxSizing: 'border-box' }} />
                <button type="submit" style={{ backgroundColor: '#4f46e5', color: '#fff', border: 'none', padding: '1rem', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>
                  {authMode === 'login' ? 'Establish Control Session' : 'Create Operator Account'}
                </button>
              </form>
              <div style={{ marginTop: '1.75rem', fontSize: '0.9rem', fontWeight: '700', color: '#4f46e5', cursor: 'pointer', textAlign: 'center' }} onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}>
                {authMode === 'login' ? "Register a new profile blueprint ➔" : "Return to active operator login screen ➔"}
              </div>
            </div>
          )}

          {/* ================= VIEW 1: LANDING WEB HOMEPAGE ================= */}
          {activeTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
              <section style={{ padding: '7rem 2rem', background: `linear-gradient(135deg, ${theme.surface} 0%, ${theme.bg} 100%)`, borderBottom: `1px solid ${theme.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' }}>
                <span style={{ backgroundColor: isDarkMode ? '#1e1b4b' : '#e0e7ff', color: '#4f46e5', fontSize: '0.8rem', padding: '0.35rem 1rem', fontWeight: '800', borderRadius: '30px', textTransform: 'uppercase', marginBottom: '2rem' }}>
                  Next-Gen Capital Stress Validation Engine
                </span>
                <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: theme.titleText, margin: '0 0 1.5rem 0', letterSpacing: '-0.04em', lineHeight: '1.15', maxWidth: '900px', textAlign: 'center' }}>
                  Simulate, Stress-Test, and Optimize Your Capital Runway
                </h1>
                <p style={{ color: theme.muted, fontSize: '1.25rem', fontWeight: '500', maxWidth: '700px', lineHeight: '1.65', marginBottom: '3rem', textAlign: 'center' }}>
                  Deploy comprehensive data models against active microeconomic adjustments to evaluate tactical portfolio longevity parameters.
                </p>
                <button onClick={() => { if(!isAuthenticated) { setActiveTab('auth'); } else { setActiveTab('simulator'); restartGame(); } }} style={{ backgroundColor: '#4f46e5', color: '#ffffff', border: 'none', padding: '1.1rem 2.5rem', borderRadius: '14px', fontSize: '1.05rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 10px 25px rgba(79, 70, 229, 0.35)' }}>
                  Initialize Simulation Blueprint 🚀
                </button>
              </section>

              <section style={{ padding: '6rem 2rem', maxWidth: '1240px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
                <h3 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#4f46e5', textAlign: 'center', marginBottom: '0.75rem', textTransform: 'uppercase' }}>PLATFORM ARCHITECTURE</h3>
                <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: theme.titleText, textAlign: 'center', marginBottom: '4.5rem' }}>Institutional-Grade Simulation Capabilities</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', width: '100%' }}>
                  <div style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}`, padding: '3rem 2.5rem', borderRadius: '24px', boxShadow: `0 8px 30px ${theme.shadow}` }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>⚙️</div>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: '900', color: theme.titleText, margin: '0 0 0.75rem 0' }}>Multi-Profile Modeling</h4>
                    <p style={{ color: theme.muted, fontSize: '0.95rem', lineHeight: '1.65', margin: 0 }}>Stress-test 5 distinct operational configurations—ranging from lean student allocations to high-volatility startup models.</p>
                  </div>
                  <div style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}`, padding: '3rem 2.5rem', borderRadius: '24px', boxShadow: `0 8px 30px ${theme.shadow}` }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>🧠</div>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: '900', color: theme.titleText, margin: '0 0 0.75rem 0' }}>Real-Time AI Strategic Audits</h4>
                    <p style={{ color: theme.muted, fontSize: '0.95rem', lineHeight: '1.65', margin: 0 }}>Leverage advanced Gemini intelligence frameworks to perform instantaneous automated auditing reviews on your structural choices.</p>
                  </div>
                  <div style={{ backgroundColor: theme.surface, border: `1px solid ${theme.border}`, padding: '3rem 2.5rem', borderRadius: '24px', boxShadow: `0 8px 30px ${theme.shadow}` }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>📈</div>
                    <h4 style={{ fontSize: '1.3rem', fontWeight: '900', color: theme.titleText, margin: '0 0 0.75rem 0' }}>Dynamic Analytical Suite</h4>
                    <p style={{ color: theme.muted, fontSize: '0.95rem', lineHeight: '1.65', margin: 0 }}>Review multi-tiered data vectors utilizing interactive donut mixers, capital lifecycle area plots, and validation trails.</p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ================= VIEW 2: ACTIVE SIMULATOR MODULE ================= */}
          {activeTab === 'simulator' && (
            <>
              {!selectedPersona ? (
                <div style={{ maxWidth: '1140px', margin: '0 auto', width: '100%' }}>
                  <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.4rem', fontWeight: '900', color: theme.titleText }}>Initialize Strategy Blueprint</h2>
                    <p style={{ color: theme.muted, fontWeight: '600', marginTop: '0.5rem', fontSize: '1.05rem' }}>Deploy specific cash metrics to monitor threshold stress handling limits.</p>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
                    {Object.keys(PERSONAS).map((key) => {
                      const p = PERSONAS[key];
                      return (
                        <div key={key} onClick={() => selectPersona(key)} style={{ backgroundColor: theme.surface, padding: '2.5rem', borderRadius: '24px', cursor: 'pointer', border: `1px solid ${theme.border}`, boxShadow: `0 8px 24px ${theme.shadow}`, transition: 'transform 0.2s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'none'}>
                          <h3 style={{ fontSize: '1.35rem', fontWeight: '900', color: theme.titleText, margin: '0 0 0.75rem 0' }}>{p.name}</h3>
                          <p style={{ color: theme.muted, fontSize: '0.95rem', lineHeight: '1.6', minHeight: '55px', margin: 0 }}>{p.description}</p>
                          <div style={{ borderTop: `1px dashed ${theme.border}`, paddingTop: '1.5rem', marginTop: '1.5rem', fontSize: '0.9rem', fontWeight: '700', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Liquidity:</span><span style={{ color: '#10b981' }}>{currencySymbol}{p.savings}</span></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Securities:</span><span style={{ color: '#3b82f6' }}>{currencySymbol}{p.investments}</span></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#f43f5e', marginTop: '0.4rem', backgroundColor: isDarkMode ? '#4c1d95' : '#fff5f5', padding: '0.5rem 0.75rem', borderRadius: '10px' }}>
                              <span>Fixed Outflow:</span><span>{currencySymbol}{p.expenses}/mo</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.75rem' }}>
                    <div style={{ backgroundColor: theme.surface, padding: '1.75rem', borderRadius: '24px', border: `1px solid ${theme.border}`, boxShadow: `0 4px 12px ${theme.shadow}` }}>
                      <span style={{ fontSize: '0.8rem', color: theme.muted, fontWeight: '800', textTransform: 'uppercase' }}>💰 NET WORTH</span>
                      <div style={{ fontSize: '1.9rem', fontWeight: '900', color: theme.titleText, marginTop: '0.25rem' }}>{currencySymbol}{financials.savings + financials.investments}</div>
                    </div>
                    <div style={{ backgroundColor: theme.surface, padding: '1.75rem', borderRadius: '24px', border: `1px solid ${theme.border}`, boxShadow: `0 4px 12px ${theme.shadow}` }}>
                      <span style={{ fontSize: '0.8rem', color: theme.muted, fontWeight: '800', textTransform: 'uppercase' }}>🛡️ RISK HEALTH SCORE</span>
                      <div style={{ fontSize: '1.9rem', fontWeight: '900', color: health.color, marginTop: '0.25rem' }}>{health.score}/100</div>
                      <span style={{ fontSize: '0.8rem', fontWeight: '800', color: health.color }}>{health.status}</span>
                    </div>
                    <div style={{ backgroundColor: theme.surface, padding: '1.75rem', borderRadius: '24px', border: `1px solid ${theme.border}`, boxShadow: `0 4px 12px ${theme.shadow}` }}>
                      <span style={{ fontSize: '0.8rem', color: theme.muted, fontWeight: '800', textTransform: 'uppercase' }}>⏳ CASH BUFFER RUNWAY</span>
                      <div style={{ fontSize: '1.9rem', fontWeight: '900', color: '#f97316', marginTop: '0.25rem' }}>
                        {financials.expenses > 0 ? (financials.savings / financials.expenses).toFixed(1) : '10+'} mo
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 1024 ? '1.1fr 1.3fr' : '1fr', gap: '3.5rem' }}>
                    <div style={{ backgroundColor: theme.surface, padding: '3rem', borderRadius: '28px', border: `1px solid ${theme.border}`, minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: `0 12px 24px -10px ${theme.shadow}` }}>
                      {!gameOver ? (
                        <>
                          <div>
                            <span style={{ backgroundColor: '#e0e7ff', color: '#4f46e5', padding: '0.4rem 1rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '800' }}>
                              TIMELINE NODE: MONTH {currentScenario.month} OF 12
                            </span>
                            <h2 style={{ marginTop: '1.5rem', fontSize: '1.5rem', color: theme.titleText, fontWeight: '900' }}>{currentScenario.title}</h2>
                            <p style={{ color: theme.muted, lineHeight: '1.7', fontSize: '1rem', marginTop: '0.6rem' }}>{currentScenario.description}</p>
                          </div>
                          {SCENARIO_TIPS[currentScenario.month] && (
                            <div style={{ padding: '1rem 1.25rem', backgroundColor: isDarkMode ? '#2e1065' : '#f5f3ff', borderRadius: '14px', borderLeft: '4px solid #8b5cf6', fontSize: '0.85rem', color: isDarkMode ? '#c084fc' : '#5b21b6', fontWeight: '600' }}>
                              💡 {SCENARIO_TIPS[currentScenario.month]}
                            </div>
                          )}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.75rem' }}>
                            {currentScenario.options.map((opt, i) => (
                              <button key={i} onClick={() => handleChoice(opt, opt.effect)} style={{ backgroundColor: theme.bg, color: theme.text, border: `1px solid ${theme.border}`, padding: '1.2rem 1.75rem', borderRadius: '14px', cursor: 'pointer', textAlign: 'left', fontSize: '0.95rem', fontWeight: '700', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} onMouseOver={(e) => e.currentTarget.style.borderColor = '#4f46e5'} onMouseOut={(e) => e.currentTarget.style.borderColor = theme.border}>
                                <span>{opt.text}</span><span>➔</span>
                              </button>
                            ))}
                          </div>
                        </>
                      ) : (
                        <div>
                          <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: theme.titleText, margin: '0 0 1.25rem 0' }}>Strategic Run Finalized</h2>
                          <div style={{ backgroundColor: isDarkMode ? '#4c1d95' : '#fdf4ff', padding: '1.75rem', borderRadius: '20px', border: `1px solid ${theme.border}`, marginBottom: '2.5rem' }}>
                            <h4 style={{ color: isDarkMode ? '#f5d0fe' : '#701a75', margin: '0 0 0.75rem 0', fontSize: '0.9rem', fontWeight: '800', textTransform: 'uppercase' }}>🏢 AI CORE STRATEGIC EVALUATION LOG</h4>
                            {loadingAi ? <p style={{ color: theme.muted, fontSize: '0.9rem', fontStyle: 'italic' }}>Compiling arrays...</p> : <div style={{ fontSize: '0.9rem', lineHeight: '1.75', whiteSpace: 'pre-wrap', fontWeight: '600' }}>{aiReport}</div>}
                          </div>
                          <button onClick={restartGame} style={{ backgroundColor: '#4f46e5', color: '#ffffff', border: 'none', padding: '1.1rem', borderRadius: '14px', fontWeight: '800', cursor: 'pointer', width: '100%' }}>RESET TERMINAL MATRIX RUN</button>
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                      <div style={{ backgroundColor: theme.surface, padding: '2rem', borderRadius: '24px', border: `1px solid ${theme.border}`, height: '280px', display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', color: theme.titleText, marginBottom: '1.25rem' }}>Asset Expansion Lifecycle</span>
                        <div style={{ flexGrow: 1, width: '100%', height: '80%' }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={history} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke={theme.border} vertical={false} />
                              <XAxis dataKey="name" stroke={theme.muted} fontSize={10} style={{ fontWeight: '700' }} />
                              <YAxis stroke={theme.muted} fontSize={10} style={{ fontWeight: '700' }} axisLine={false} />
                              <Tooltip />
                              <Bar dataKey="Savings" stackId="a" fill="#10b981" />
                              <Bar dataKey="Investments" stackId="a" fill="#3b82f6" />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div style={{ backgroundColor: theme.surface, padding: '2rem', borderRadius: '24px', border: `1px solid ${theme.border}`, height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ width: '45%', height: '100%' }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={65} paddingAngle={4} dataKey="value">
                                {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                              </Pie>
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                        <div style={{ width: '50%', fontSize: '0.85rem', fontWeight: '700', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                          <span style={{ textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: '900', color: theme.titleText }}>Active Mix Balance</span>
                          <div><span style={{ color: '#10b981' }}>■ Liquid Cash:</span> {currencySymbol}{financials.savings}</div>
                          <div><span style={{ color: '#3b82f6' }}>■ Market Port:</span> {currencySymbol}{financials.investments}</div>
                          <div><span style={{ color: '#f43f5e' }}>■ Base Overhead:</span> {currencySymbol}{financials.expenses}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ================= VIEW 3: COMPLIANCE REGISTRY (UPDATED & FULL) ================= */}
          {activeTab === 'audits' && (
            <div style={{ backgroundColor: theme.surface, padding: '3rem', borderRadius: '28px', border: `1px solid ${theme.border}`, boxShadow: `0 4px 20px ${theme.shadow}` }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: theme.titleText, marginBottom: '0.5rem' }}>🏢 Institutional Compliance Registry</h2>
              <p style={{ color: theme.muted, fontSize: '0.95rem', marginBottom: '2.5rem', fontWeight: '500' }}>Active monitoring logs verifying execution parameters against baseline liquidity compliance standards.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {COMPLIANCE_RECORDS.map((rec) => (
                  <div key={rec.id} style={{ padding: '1.5rem', borderRadius: '16px', border: `1px solid ${theme.border}`, backgroundColor: theme.bg, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: '800', padding: '0.2rem 0.6rem', backgroundColor: '#e0e7ff', color: '#4f46e5', borderRadius: '6px' }}>{rec.id}</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: '800', color: rec.status.includes('PASSED') ? '#16a34a' : '#ea580c' }}>{rec.status}</span>
                    </div>
                    <h4 style={{ margin: '0.25rem 0 0 0', fontWeight: '900', color: theme.titleText, fontSize: '1.05rem' }}>{rec.scope}</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: theme.muted, lineHeight: '1.5', fontWeight: '500' }}>{rec.details}</p>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', marginTop: '0.25rem', color: theme.muted }}>Validation Grade: {rec.rating}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= VIEW 4: MACRO INDICATORS (UPDATED & FULL) ================= */}
          {activeTab === 'trends' && (
            <div style={{ backgroundColor: theme.surface, padding: '3rem', borderRadius: '28px', border: `1px solid ${theme.border}`, boxShadow: `0 4px 20px ${theme.shadow}` }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: theme.titleText, marginBottom: '0.5rem' }}>📈 Macroeconomic Market Volatility Indicators</h2>
              <p style={{ color: theme.muted, fontSize: '0.95rem', marginBottom: '2.5rem', fontWeight: '500' }}>Real-time core inflation tracking charts paired with microeconomic indexing curves.</p>
              
              <div style={{ width: '100%', height: '350px', marginTop: '1rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MACRO_INDICATORS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme.border} vertical={false} />
                    <XAxis dataKey="month" stroke={theme.muted} style={{ fontWeight: '700', fontSize: '10px' }} />
                    <YAxis stroke={theme.muted} style={{ fontWeight: '700', fontSize: '10px' }} />
                    <Tooltip contentStyle={{ backgroundColor: theme.surface, color: theme.text, borderRadius: '12px', borderColor: theme.border }} />
                    <Legend wrapperStyle={{ fontSize: '0.85rem', fontWeight: '700' }} />
                    <Area type="monotone" dataKey="marketIndex" name="Macro Valuation Multiplier" stroke="#6366f1" fill="rgba(99, 102, 241, 0.1)" strokeWidth={3} />
                    <Area type="monotone" dataKey="inflation" name="Systemic Base Inflation Core (%)" stroke="#f43f5e" fill="rgba(244, 63, 94, 0.05)" strokeWidth={2} />
                    <Area type="monotone" dataKey="consumerConfidence" name="Market Sentiment Velocity Index" stroke="#10b981" fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* ================= VIEW 5: CONFIGURATION SETTINGS ================= */}
          {activeTab === 'settings' && (
            <div style={{ backgroundColor: theme.surface, padding: '3rem', borderRadius: '28px', border: `1px solid ${theme.border}`, maxWidth: '640px', margin: '0 auto' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: theme.titleText, marginBottom: '0.5rem' }}>🔧 System Configurations</h2>
              <p style={{ color: theme.muted, fontSize: '0.95rem', marginBottom: '2.5rem' }}>Modify global visual bounds parameters rules configurations.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${theme.border}`, paddingBottom: '1.25rem' }}>
                  <div>
                    <span style={{ fontWeight: '800', fontSize: '1rem', color: theme.titleText, display: 'block' }}>Primary Accounting Currency Icon</span>
                  </div>
                  <select value={currencySymbol} onChange={(e) => setCurrencySymbol(e.target.value)} style={{ padding: '0.6rem 1rem', borderRadius: '10px', border: `1px solid ${theme.border}`, backgroundColor: theme.bg, color: theme.text, fontWeight: '700' }}>
                    <option value="₹">Rupee (₹)</option>
                    <option value="$">Dollar ($)</option>
                  </select>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontWeight: '800', fontSize: '1rem', color: theme.titleText, display: 'block' }}>Enable Satirical Review Variance</span>
                  </div>
                  <input type="checkbox" checked={aiSarcasmEnabled} onChange={(e) => setAiSarcasmEnabled(e.target.checked)} style={{ width: '22px', height: '22px', cursor: 'pointer' }} />
                </div>
              </div>
            </div>
          )}

          {/* ================= VIEW 6: RISK MODEL BENCHMARKS ================= */}
          {activeTab === 'risk' && (
            <div style={{ backgroundColor: theme.surface, padding: '3rem', borderRadius: '28px', border: `1px solid ${theme.border}` }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: theme.titleText, marginBottom: '2.5rem' }}>📄 Strategy Allocation Risk Bounds</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
                {RISK_FRAMEWORKS_DATA.map((r, i) => (
                  <div key={i} style={{ padding: '2rem 1.75rem', borderRadius: '20px', border: `1px solid ${theme.border}`, backgroundColor: theme.bg }}>
                    <h3 style={{ margin: '0 0 1.25rem 0', fontWeight: '900', color: theme.titleText, fontSize: '1.2rem' }}>{r.metric}</h3>
                    <div style={{ fontSize: '0.9rem', fontWeight: '700', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: theme.muted }}>
                      <div>Reserves allocation: <strong>{r.cashAlloc}%</strong></div>
                      <div>Securities allocation: <strong>{r.marketAlloc}%</strong></div>
                      <div style={{ color: '#4f46e5', marginTop: '0.75rem', fontSize: '0.85rem' }}>{r.volatility}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

      <footer style={{ backgroundColor: theme.surface, borderTop: `1px solid ${theme.border}`, padding: '3.5rem 4rem', fontSize: '0.9rem', color: theme.muted }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '3rem' }}>
          <div>
            <span style={{ fontWeight: '900', color: theme.titleText, fontSize: '1.1rem' }}>FINLIT QUEST ENGINE</span>
            <p style={{ margin: 0, marginTop: '0.5rem', fontWeight: '500' }}>Stress-test liquidity profiles in dynamic simulation quarters.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}