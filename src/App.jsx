// src/App.jsx
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { GoogleGenAI } from '@google/genai';
import { MONTHLY_SCENARIOS } from './scenarios.js';

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [financials, setFinancials] = useState({ savings: 30000, investments: 10000, expenses: 5000 });
  const [history, setHistory] = useState([{ name: 'Start', Savings: 30000, Investments: 10000, Expenses: 5000 }]);
  const [gameOver, setGameOver] = useState(false);
  
  const [aiReport, setAiReport] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);

  const currentScenario = MONTHLY_SCENARIOS[currentIdx];

  const generateAiFeedback = async (finalStats) => {
    setLoadingAi(true);
    
    // Remember to replace the placeholder string below with your real API key from Google AI Studio
  // New secure way
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

    const prompt = `
      You are a witty, slightly sarcastic, but highly professional financial advisor reviewing a college student's financial performance after a 12-month simulation.
      
      Here are their final financial metrics:
      - Remaining Liquid Savings: ₹${finalStats.savings}
      - Total Investment Portfolio Value: ₹${finalStats.investments}
      - Monthly Baseline Expenses: ₹${finalStats.expenses}
      
      Provide a personalized 'Fiscal Report Card' in exactly 3 short, sharp bullet points. 
      Analyze their choices (e.g., if they have no investments, roast their fear of markets; if they are broke, highlight their overspending). Keep it engaging, educational, and fun for a hackathon demo!
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      setAiReport(response.text);
    } catch (error) {
      console.error("Gemini Error:", error);
      setAiReport("Review Complete: Exceptional effort! You successfully balanced your accounts across multiple dynamic quarters. Focus on building an emergency fund of at least 3 months of baseline expenses next!");
    } finally {
      setLoadingAi(false);
    }
  };

  const handleChoice = (effect) => {
    const updated = {
      savings: Math.max(0, financials.savings + effect.savings),
      investments: Math.max(0, financials.investments + effect.investments),
      expenses: Math.max(0, financials.expenses + effect.expenses)
    };

    setFinancials(updated);

    const nextMonthLabel = `Month ${currentScenario.month}`;
    const nextHistory = [...history, {
      name: nextMonthLabel,
      Savings: updated.savings,
      Investments: updated.investments,
      Expenses: updated.expenses
    }];
    
    setHistory(nextHistory);

    if (currentIdx < MONTHLY_SCENARIOS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setGameOver(true);
      generateAiFeedback(updated);
    }
  };

  const restartGame = () => {
    setCurrentIdx(0);
    setFinancials({ savings: 30000, investments: 10000, expenses: 5000 });
    setHistory([{ name: 'Start', Savings: 30000, Investments: 10000, Expenses: 5000 }]);
    setGameOver(false);
    setAiReport("");
  };

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif', padding: '2rem' }}>
      <header style={{ borderBottom: '1px solid #334155', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <h1 style={{ color: '#38bdf8', fontSize: '1.8rem', margin: 0 }}>FinLit Quest</h1>
        <p style={{ color: '#94a3b8', margin: '0.2rem 0 0 0' }}>The 3-Minute Fiscal Survival Simulator</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth > 768 ? '1fr 1.2fr' : '1fr', gap: '2rem' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Top Status Indicators */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div style={{ background: '#1e293b', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #22c55e' }}>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Savings</span>
              <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#22c55e' }}>₹{financials.savings}</div>
            </div>
            <div style={{ background: '#1e293b', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Investments</span>
              <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#3b82f6' }}>₹{financials.investments}</div>
            </div>
            <div style={{ background: '#1e293b', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #ef4444' }}>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Fixed Expenses</span>
              <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#ef4444' }}>₹{financials.expenses}</div>
            </div>
          </div>

          {/* Gameplay Content Area */}
          <div style={{ background: '#1e293b', padding: '2rem', borderRadius: '12px', border: '1px solid #334155', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            {!gameOver ? (
              <>
                <div>
                  <span style={{ background: '#38bdf8', color: '#0f172a', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                    MONTH {currentScenario.month} / 12
                  </span>
                  <h2 style={{ marginTop: '1rem', fontSize: '1.4rem', color: '#f1f5f9' }}>{currentScenario.title}</h2>
                  <p style={{ color: '#cbd5e1', lineHeight: '1.6', fontSize: '0.95rem' }}>{currentScenario.description}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1.5rem' }}>
                  {currentScenario.options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleChoice(opt.effect)}
                      style={{ background: '#334155', color: '#f8fafc', border: 'none', padding: '1rem', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', fontSize: '0.9rem', transition: '0.2s' }}
                      onMouseOver={(e) => e.target.style.background = '#475569'}
                      onMouseOut={(e) => e.target.style.background = '#334155'}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ padding: '1rem 0' }}>
                <h2 style={{ color: '#a855f7', fontSize: '1.6rem', marginBottom: '0.5rem' }}>🎉 Simulation Complete!</h2>
                <p style={{ color: '#94a3b8', marginTop: 0, marginBottom: '1.5rem' }}>You survived 12 months of high-stakes student budgeting.</p>
                
                <div style={{ background: '#0f172a', padding: '1.2rem', borderRadius: '8px', border: '1px solid #a855f7', minHeight: '100px', marginBottom: '1.5rem' }}>
                  <h4 style={{ color: '#a855f7', margin: '0 0 0.5rem 0', fontSize: '0.95rem', textTransform: 'uppercase' }}>🧠 AI Advisor Performance Review</h4>
                  {loadingAi ? (
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', fontStyle: 'italic' }}>Analyzing your financial footprint, calculating wealth metrics...</p>
                  ) : (
                    <p style={{ color: '#e2e8f0', fontSize: '0.9rem', lineHeight: '1.6', whiteSpace: 'pre-wrap', margin: 0 }}>{aiReport}</p>
                  )}
                </div>

                <button 
                  onClick={restartGame}
                  style={{ background: '#a855f7', color: '#fff', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', width: '100%' }}
                >
                  Try Another Strategy
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Chart */}
        <div style={{ background: '#1e293b', padding: '1.5rem', borderRadius: '12px', border: '1px solid #334155', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', color: '#94a3b8' }}>Dynamic Asset Accumulation Track</h3>
          <div style={{ flexGrow: 1, width: '100%', minHeight: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} />
                <Legend verticalAlign="top" height={36} />
                <Bar dataKey="Savings" stackId="a" fill="#22c55e" />
                <Bar dataKey="Investments" stackId="a" fill="#3b82f6" />
                <Bar dataKey="Expenses" stroke="#ef4444" fill="transparent" strokeWidth={2} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}