import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import $ from 'jquery';
import '../styles/auth.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const [error, setError] = useState('');

  useEffect(() => {
    // jQuery: real-time input validation (highlight empty fields on blur)
    $('.auth-input').on('blur', function() {
      if (!$(this).val()) {
        $(this).css('border-color', '#ff4d4d');
      } else {
        $(this).css('border-color', 'var(--border)');
      }
    });

    return () => {
      $('.auth-input').off('blur');
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // jQuery check before submitting
    let isValid = true;
    $('.auth-input').each(function() {
      if (!$(this).val()) {
        $(this).css('border-color', '#ff4d4d');
        isValid = false;
      }
    });

    if (!isValid) {
      setError('Please fill in all fields');
      return;
    }

    const result = await login(email, password);
    if (!result.success) {
      setError(result.error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">NexChat</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>EMAIL IDENTITY</label>
            <input
              type="email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="input-group">
            <label>SECURE ACCESS KEY</label>
            <input
              type="password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="auth-button">
            Initialize Session
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
