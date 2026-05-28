import { createContext, useContext, useState, useEffect } from 'react';
import { USERS, ADMIN_CREDENTIALS } from '../data/mockData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('lwl_user');
      if (saved) setUser(JSON.parse(saved));
    } catch {}
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Admin check
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminUser = USERS.find(u => u.email === email) || { id: 1, name: 'Admin User', email, role: 'admin' };
      setUser(adminUser);
      localStorage.setItem('lwl_user', JSON.stringify(adminUser));
      return { success: true, role: 'admin' };
    }
    // Customer check
    const found = USERS.find(u => u.email === email && u.role === 'customer');
    if (found) {
      if (found.status === 'blocked') return { success: false, error: 'Your account has been blocked. Please contact support.' };
      setUser(found);
      localStorage.setItem('lwl_user', JSON.stringify(found));
      return { success: true, role: 'customer' };
    }
    return { success: false, error: 'Invalid email or password.' };
  };

  const register = (data) => {
    const newUser = {
      id: Date.now(), name: data.name, email: data.email, phone: data.phone,
      role: 'customer', joinDate: new Date().toISOString().split('T')[0],
      totalOrders: 0, totalSpent: 0, status: 'active', avatar: null,
    };
    setUser(newUser);
    localStorage.setItem('lwl_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lwl_user');
  };

  const isAdmin = user?.role === 'admin';
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
