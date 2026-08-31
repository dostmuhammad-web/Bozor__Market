import { createContext, useContext, useState } from 'react';
const AuthContext = createContext();
const STORAGE_KEY = 'bozor_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { const s = localStorage.getItem(STORAGE_KEY); return s ? JSON.parse(s) : null; } catch { return null; }
  });

  const login = async (email, password) => {
    const mockUser = { _id: 'u1', name: email.split('@')[0], email, phone: '+998901234567', role: 'user', avatar: '' };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    localStorage.setItem('token', 'mock-token');
    setUser(mockUser);
    return mockUser;
  };

  const register = async ({ name, email, phone, password }) => {
    const mockUser = { _id: Date.now().toString(), name, email, phone, role: 'user', avatar: '' };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    localStorage.setItem('token', 'mock-token');
    setUser(mockUser);
    return mockUser;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('token');
    setUser(null);
  };

  const updateUser = (newData) => {
    const updated = { ...user, ...newData };
    setUser(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
