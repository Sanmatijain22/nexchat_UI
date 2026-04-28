import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [activeTheme, setActiveTheme] = useState('pink'); // Default theme


  const themes = {
    purple: {
      '--accent-primary': '#6c63ff',
      '--accent-glow': 'rgba(108, 99, 255, 0.4)'
    },
    pink: {
      '--accent-primary': '#ff3c8e',
      '--accent-glow': 'rgba(255, 60, 142, 0.4)'
    },
    blue: {
      '--accent-primary': '#00d4ff',
      '--accent-glow': 'rgba(0, 212, 255, 0.4)'
    }
  };


  useEffect(() => {
    const root = document.documentElement;
    const themeVars = themes[activeTheme];
    if (themeVars) {
      Object.entries(themeVars).forEach(([key, value]) => {
        root.style.setProperty(key, value);
      });
    }
  }, [activeTheme]);

  return (
    <ThemeContext.Provider value={{ activeTheme, setActiveTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
