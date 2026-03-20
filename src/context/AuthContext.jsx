import React, { createContext, useContext, useState, useEffect } from 'react';
import UserService from '../services/UserService.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = UserService.getSession();
    if (session) setUser(session);
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const u = await UserService.login(credentials);
    UserService.saveSession(u);
    setUser(u);
    return u;
  };

  const register = async (data) => {
    const u = await UserService.register(data);
    UserService.saveSession(u);
    setUser(u);
    return u;
  };

  const logout = () => {
    UserService.clearSession();
    setUser(null);
  };

  const updateAccount = async (data) => {
    const updated = await UserService.update(user.id, data);
    UserService.saveSession(updated);
    setUser(updated);
    return updated;
  };

  const deleteAccount = () => {
    UserService.delete(user.id);
    UserService.clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateAccount, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans un AuthProvider');
  return ctx;
};
