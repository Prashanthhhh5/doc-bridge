import { createContext, useContext, useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null); // { name, email, role, bio, avatarColor, token }
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('docbridge-auth');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setCurrentUser(parsed);
        axiosClient.defaults.headers.common['Authorization'] = `Bearer ${parsed.token}`;
      } catch { localStorage.removeItem('docbridge-auth'); }
    }
    setLoading(false);
  }, []);

  const signIn = (userData) => {
    localStorage.setItem('docbridge-auth', JSON.stringify(userData));
    axiosClient.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
    setCurrentUser(userData);
  };

  const signOut = () => {
    localStorage.removeItem('docbridge-auth');
    delete axiosClient.defaults.headers.common['Authorization'];
    setCurrentUser(null);
  };

  const updateUser = (updates) => {
    const updated = { ...currentUser, ...updates };
    localStorage.setItem('docbridge-auth', JSON.stringify(updated));
    setCurrentUser(updated);
  };

  return (
    <AuthContext.Provider value={{ currentUser, signIn, signOut, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useUser must be used within a UserProvider');
  return ctx;
};
