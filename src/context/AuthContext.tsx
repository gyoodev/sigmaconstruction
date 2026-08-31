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
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  adminProfile: null,
  isAdmin: false,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [adminProfile, setAdminProfile] = useState<AdminUser | null>(null);

  useEffect(() => {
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
      } else {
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
    } catch (err: any) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await logoutAdmin();
    } catch (err) {
      console.warn('Logout notice:', err);
    } finally {
      setUser(null);
      setIsAdmin(false);
      setAdminProfile(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, adminProfile, isAdmin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
