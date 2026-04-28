import React, { createContext, useContext, useState, useEffect } from 'react';
// Test comment
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      // In a real app, we would validate the token here
      // setUser(decodedToken);
      setUser({ id: 'u1', name: 'Alex Rivera', email: 'alex@example.com' }); // Mock user
    } else {
      localStorage.removeItem('token');
      setUser(null);
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    try {
      // Mock API call
      // const response = await axios.post('/api/auth/login', { email, password });
      // const { token, user } = response.data;
      
      const mockToken = 'mock-jwt-token';
      const mockUser = { id: 'u1', name: 'Alex Rivera', email };
      
      setToken(mockToken);
      setUser(mockUser);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
