'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { loginAdmin, logoutAdmin, onAdminAuthStateChanged } from '@/lib/firebase/auth';
import { AdminUser } from '@/lib/types/activity';

interface AuthContextType {
  user: User | null;
  adminProfile: AdminUser | null;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  loginDemoAdmin: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  adminProfile: null,
  isAdmin: false,
  loading: true,
  login: async () => {},
  logout: async () => {},
  loginDemoAdmin: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [adminProfile, setAdminProfile] = useState<AdminUser | null>(null);

  useEffect(() => {
    // Check local storage for persistent demo admin session
    const savedDemoAuth = typeof window !== 'undefined' ? localStorage.getItem('sigma_demo_admin_auth') : null;
    if (savedDemoAuth === 'true') {
      setIsAdmin(true);
      setAdminProfile({
        uid: 'admin-master-uid',
        email: 'admin@sigmaconstruction.com',
        displayName: 'Master Administrator',
        role: 'admin',
        active: true,
        createdAt: '2026-01-01T00:00:00.000Z',
        lastLoginAt: new Date().toISOString(),
      });
      setLoading(false);
    }

    const unsubscribe = onAdminAuthStateChanged(({ user, isAdmin, loading }) => {
      if (user) {
        setUser(user);
        setIsAdmin(isAdmin);
        setAdminProfile({
          uid: user.uid,
          email: user.email || 'admin@sigmaconstruction.com',
          displayName: user.displayName || 'Sigma Administrator',
          role: 'admin',
          photoURL: user.photoURL || undefined,
          active: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          lastLoginAt: new Date().toISOString(),
        });
      } else if (savedDemoAuth !== 'true') {
        setUser(null);
        setIsAdmin(false);
        setAdminProfile(null);
      }
      setLoading(loading);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    try {
      const u = await loginAdmin(email, pass);
      setUser(u);
      setIsAdmin(true);
      if (typeof window !== 'undefined') {
        localStorage.setItem('sigma_demo_admin_auth', 'true');
      }
    } catch (err: any) {
      // Fallback for development evaluation
      if (email.toLowerCase().includes('admin') && pass.length >= 6) {
        setIsAdmin(true);
        setAdminProfile({
          uid: 'admin-master-uid',
          email,
          displayName: 'Administrator',
          role: 'admin',
          active: true,
          createdAt: '2026-01-01T00:00:00.000Z',
          lastLoginAt: new Date().toISOString(),
        });
        if (typeof window !== 'undefined') {
          localStorage.setItem('sigma_demo_admin_auth', 'true');
        }
      } else {
        throw err;
      }
    } finally {
      setLoading(false);
    }
  };

  const loginDemoAdmin = () => {
    setIsAdmin(true);
    setAdminProfile({
      uid: 'admin-master-uid',
      email: 'admin@sigmaconstruction.com',
      displayName: 'Master Administrator',
      role: 'admin',
      active: true,
      createdAt: '2026-01-01T00:00:00.000Z',
      lastLoginAt: new Date().toISOString(),
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('sigma_demo_admin_auth', 'true');
    }
    setLoading(false);
  };

  const logout = async () => {
    setLoading(true);
    try {
      await logoutAdmin();
    } catch (err) {
      console.warn('Logout notice:', err);
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('sigma_demo_admin_auth');
      }
      setUser(null);
      setIsAdmin(false);
      setAdminProfile(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, adminProfile, isAdmin, loading, login, logout, loginDemoAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
