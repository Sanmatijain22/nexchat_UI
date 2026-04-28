import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Sidebar = ({ activeTab, onTabSelect }) => {
  const { user } = useAuth();
  
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 16 16">
            <path d="M8 1L2 5v6l6 4 6-4V5L8 1z"/>
          </svg>
        </div>
        <div>
          <span className="logo-name">NexChat</span>
          <span className="logo-sub">Quantum Secure</span>
        </div>
      </div>
      
      <nav>
        <div 
          className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => onTabSelect('chat')}
        >
          <svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M1 2h14v10H1V2zm1 1v8h12V3H2zm2 2h8v1H4V5zm0 2h6v1H4V7z"/>
          </svg>
          Messages
        </div>
        <div 
          className={`nav-item ${activeTab === 'themes' ? 'active' : ''}`}
          onClick={() => onTabSelect('themes')}
        >
          <svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm0 2a2 2 0 110 4 2 2 0 010-4zm0 9.5c-2.5 0-4.71-1.28-6-3.22C2.02 7.3 5 6 8 6s5.98 1.3 6 3.28A7.14 7.14 0 018 12.5z"/>
          </svg>
          Themes
        </div>
        <div className="nav-item">
          <svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1L1 5v6h2v-4h10v4h2V5L8 1zm-2 9h4v4H6v-4z"/>
          </svg>
          Network
        </div>
        <div className="nav-item">
          <svg viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 2h12v12H2V2zm2 2v8h8V4H4zm1 1h6v1H5V5zm0 2h4v1H5V7zm0 2h5v1H5V9z"/>
          </svg>
          Vault
        </div>
      </nav>

      <div className="user-card">
        <div className="avatar">
          {user?.name?.substring(0, 2).toUpperCase() || 'CU'}
        </div>
        <div>
          <span className="user-name">{user?.name || 'Cipher_User'}</span>
          <span className="user-tier">Pro Tier</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

