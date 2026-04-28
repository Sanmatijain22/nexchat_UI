import React, { useState, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';
import '../styles/themes-page.css';

const ThemesPage = () => {
  const { activeTheme, setActiveTheme } = useTheme();
  const [appliedThemeId, setAppliedThemeId] = useState(null);

  const themes = [
    {
      id: 'purple',
      name: 'Purple Haze',
      label: 'Premium Aesthetic',
      desc: 'Deep violet accents with pulsing neon glows designed for late-night technical sessions.',
      color: '#6c63ff',
      icon: (
        <svg viewBox="0 0 18 18" fill="#6c63ff">
          <path d="M9 1l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" />
        </svg>
      ),
      preview: [
        { type: 'sys', text: 'Initializing secure uplink...' },
        { type: 'right', text: 'Connection established. Welcome back, Cipher.' },
        { type: 'sys', text: 'Awaiting further commands.' }
      ]
    },
    {
      id: 'pink',
      name: 'Neon Pink',
      label: 'High Contrast',
      desc: 'Vibrant pink energy flows through every interaction. High-visibility for fast-paced environments.',
      color: '#ff3c8e',
      icon: (
        <svg viewBox="0 0 18 18" fill="none" stroke="#ff3c8e" strokeWidth="1.5">
          <path d="M9 2l2.5 5 5.5.8-4 3.9.95 5.5L9 14.5l-4.95 2.7.95-5.5L1 7.8l5.5-.8z" />
        </svg>
      ),
      preview: [
        { type: 'sys', text: 'Protocol X-7 active.' },
        { type: 'right', text: 'Initiate data sweep across all nodes.' },
        { type: 'sys', text: 'Sweep in progress... 42% complete.' }
      ]
    },
    {
      id: 'blue',
      name: 'Electric Blue',
      label: 'Standard Logic',
      desc: 'Cyan-blue accents and electric glows. The default choice for the elite security professional.',
      color: '#00d4ff',
      icon: (
        <svg viewBox="0 0 18 18" fill="none" stroke="#00d4ff" strokeWidth="1.5">
          <circle cx="9" cy="9" r="7" />
          <circle cx="9" cy="9" r="3" />
          <path d="M9 2v2M9 14v2M2 9h2M14 9h2" />
        </svg>
      ),
      preview: [
        { type: 'sys', text: 'Incoming transmission...' },
        { type: 'right', text: 'Decode using the primary key set.' },
        { type: 'sys', text: 'Decryption successful.' }
      ]
    }
  ];

  const handleApply = (id) => {
    setAppliedThemeId(id);
    setActiveTheme(id);
    setTimeout(() => setAppliedThemeId(null), 1500);
  };


  return (
    <div className="main">
      <header className="topbar">
        <div className="search-wrap">
          <svg className="search-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="6.5" cy="6.5" r="4" />
            <path d="M11 11l3 3" />
          </svg>
          <input type="text" placeholder="Search themes..." />
        </div>
        <div className="topbar-title">Theme Selection</div>
        <div className="topbar-icons">
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a5 5 0 014.9 6.03C14.14 7.58 15 8.7 15 10a3 3 0 01-3 3H4a3 3 0 01-3-3c0-1.3.86-2.42 2.1-2.97A5 5 0 018 1zm0 1a4 4 0 00-3.94 4.73.5.5 0 01-.4.55A2 2 0 002 9a2 2 0 002 2h8a2 2 0 002-2 2 2 0 00-1.66-1.97.5.5 0 01-.4-.55A4 4 0 008 2zm0 9.5a1.5 1.5 0 01-1.5-1.5h3A1.5 1.5 0 018 11.5z"/></svg>
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a7 7 0 100 14A7 7 0 008 1zM7 5h2v5H7V5zm0 6h2v2H7v-2z"/></svg>
          <svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 3h10v2H3V3zm2 4h6v2H5V7zm2 4h2v2H7v-2z"/></svg>
          <div className="topbar-avatar"></div>
        </div>
      </header>

      <main className="content">
        <h1 className="page-title">Interface Identity</h1>
        <p className="page-sub">Personalize your encrypted workspace with high-contrast electric visuals.</p>

        <div className="themes-grid">
          {themes.map((theme) => (
            <div 
              key={theme.id} 
              className={`theme-card theme-${theme.id} ${activeTheme === theme.id ? 'active-theme' : ''}`}
            >
              {activeTheme === theme.id && <div className="current-badge">CURRENT</div>}
              <div className="preview-box">
                {theme.preview.map((msg, idx) => (
                  <div key={idx} className={`msg-bubble ${msg.type}`}>
                    {msg.text}
                  </div>
                ))}
              </div>
              <div className="theme-info">
                <div className="theme-name-row">
                  <div className="theme-name">{theme.name}</div>
                  <div className="theme-icon">{theme.icon}</div>
                </div>
                <span className="theme-label">{theme.label}</span>
                <p className="theme-desc">{theme.desc}</p>
                <button 
                  className={`apply-btn ${activeTheme === theme.id ? 'active-btn' : ''}`}
                  onClick={() => handleApply(theme.id)}
                >
                  {appliedThemeId === theme.id ? 'Applied!' : (activeTheme === theme.id ? 'Active Theme' : 'Apply Theme')}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bottom-row">
          <div className="custom-card">
            <div className="plus-btn">
              <svg viewBox="0 0 20 20" fill="none">
                <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="custom-title">Create Custom Theme</div>
            <p className="custom-desc">Mix your own neon gradients, adjust backdrop blur levels, and define custom bubble glow intensities.</p>
            <button className="open-btn">Open Architect</button>
          </div>

          <div className="analytics-card">
            <div className="analytics-title">Theme Analytics</div>
            <p className="analytics-sub">User engagement by color palette across the NexChat network.</p>
            
            {[
              { label: 'Purple Haze', pct: 45, class: 'bar-violet' },
              { label: 'Electric Blue', pct: 32, class: 'bar-cyan' },
              { label: 'Neon Pink', pct: 23, class: 'bar-pink' }
            ].map((stat) => (
              <div key={stat.label} className="bar-row">
                <div className="bar-label-row">
                  <span className="bar-label">{stat.label}</span>
                  <span className="bar-pct">{stat.pct}%</span>
                </div>
                <div className="bar-track">
                  <div 
                    className={`bar-fill ${stat.class}`} 
                    style={{ width: `${stat.pct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ThemesPage;
