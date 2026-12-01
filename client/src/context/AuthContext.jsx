import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();
const TOKEN_KEY = 'katanusa_admin_token';
const USER_KEY = 'katanusa_admin_user';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || null);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY)) || null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(!!localStorage.getItem(TOKEN_KEY));

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, []);

  // Verifikasi sesi ke server saat aplikasi dibuka.
  // Hanya logout bila server MENOLAK token (401); gangguan jaringan tidak memutus sesi.
  useEffect(() => {
    let cancelled = false;
    async function check() {
      if (!localStorage.getItem(TOKEN_KEY)) { setLoading(false); return; }
      try {
        const res = await api.getMe();
        if (!cancelled && res.success) {
          setUser(res.user);
          localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        }
      } catch (err) {
        if (!cancelled && err.status === 401) logout();
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    check();
    return () => { cancelled = true; };
  }, [logout]);

  // Token ditolak di mana pun -> keluar
  useEffect(() => {
    window.addEventListener('katanusa:unauthorized', logout);
    return () => window.removeEventListener('katanusa:unauthorized', logout);
  }, [logout]);

  const login = async (email, password) => {
    const res = await api.login(email, password);
    if (!res.success || !res.token) throw new Error(res.message || 'Login gagal.');
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(USER_KEY, JSON.stringify(res.user));
    setToken(res.token);
    setUser(res.user);
    return res;
  };

  const updateUser = (next) => {
    setUser(next);
    localStorage.setItem(USER_KEY, JSON.stringify(next));
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, isAuthenticated: !!token && !!user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
