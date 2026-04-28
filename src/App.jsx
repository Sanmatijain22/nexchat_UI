import React, { useState } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { ThemeProvider } from './hooks/useTheme';
import LoginPage from './pages/LoginPage';
import ChatPage from './pages/ChatPage';
import ThemesPage from './pages/ThemesPage';
import Sidebar from './components/Sidebar';
import './styles/variables.css';
import './styles/layout.css';
import './styles/animations.css';

const Navigation = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('chat');

  if (loading) {
    return <div style={{ color: 'white', padding: '20px' }}>Loading...</div>;
  }

  if (!user) return <LoginPage />;

  return (
    <div className="app">
      <Sidebar activeTab={activeTab} onTabSelect={setActiveTab} />
      {activeTab === 'chat' ? <ChatPage /> : <ThemesPage />}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Navigation />
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;


