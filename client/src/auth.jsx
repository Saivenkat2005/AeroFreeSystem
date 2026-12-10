import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from './api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('devflow-token')));

  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
      setLoading(false);
    };
    window.addEventListener('devflow:unauthorized', handleUnauthorized);
    if (localStorage.getItem('devflow-token')) {
      api.get('/auth/me')
        .then(({ data }) => setUser(data.data.user))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    }
    return () => window.removeEventListener('devflow:unauthorized', handleUnauthorized);
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    async authenticate(path, credentials) {
      const { data } = await api.post(path, credentials);
      localStorage.setItem('devflow-token', data.data.token);
      setUser(data.data.user);
    },
    logout() {
      localStorage.removeItem('devflow-token');
      setUser(null);
    }
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
