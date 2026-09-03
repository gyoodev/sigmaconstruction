'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { loginAdmin, logoutAdmin, onAdminAuthStateChanged, updateAdminAuthProfile } from '@/lib/firebase/auth';
import { getAdminProfile, saveAdminProfile } from '@/lib/firebase/firestore';
import { AdminUser } from '@/lib/types/activity';

interface AuthContextType {
  user: User | null;
  adminProfile: AdminUser | null;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (displayName: string, photoURL?: string, newPassword?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  adminProfile: null,
  isAdmin: false,
  loading: true,
  login: async () => {},
  logout: async () => {},
  updateProfile: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [adminProfile, setAdminProfile] = useState<AdminUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAdminAuthStateChanged(async ({ user, isAdmin, loading }) => {
      if (user) {
        setUser(user);
        setIsAdmin(isAdmin);

        // Attempt to fetch saved profile from Firestore/localStorage
        const remoteProfile = await getAdminProfile(user.uid);

        const activeProfile: AdminUser = {
          uid: user.uid,
          email: user.email || 'admin@sigmaconstruction.com',
          displayName: remoteProfile?.displayName || user.displayName || (user.email ? user.email.split('@')[0] : 'Administrator'),
          role: 'admin',
          photoURL: remoteProfile?.photoURL || user.photoURL || undefined,
          active: true,
          createdAt: remoteProfile?.createdAt || '2026-01-01T00:00:00.000Z',
          lastLoginAt: new Date().toISOString(),
        };

        setAdminProfile(activeProfile);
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

      const remoteProfile = await getAdminProfile(u.uid);
      const activeProfile: AdminUser = {
        uid: u.uid,
        email: u.email || email,
        displayName: remoteProfile?.displayName || u.displayName || email.split('@')[0],
        role: 'admin',
        photoURL: remoteProfile?.photoURL || u.photoURL || undefined,
        active: true,
        createdAt: remoteProfile?.createdAt || '2026-01-01T00:00:00.000Z',
        lastLoginAt: new Date().toISOString(),
      };
      setAdminProfile(activeProfile);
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

  const updateProfile = async (displayName: string, photoURL?: string, newPassword?: string) => {
    if (!user && !adminProfile) return;
    const uid = user?.uid || adminProfile?.uid || 'admin-master';
    const email = user?.email || adminProfile?.email || 'admin@sigmaconstruction.com';

    // 1. Update Firebase Auth user
    try {
      await updateAdminAuthProfile(displayName, photoURL, newPassword);
    } catch (err) {
      console.warn('Update Auth notice:', err);
    }

    // 2. Update Firestore & LocalStorage
    const updatedProfile: AdminUser = {
      uid,
      email,
      displayName: displayName.trim(),
      role: 'admin',
      photoURL,
      active: true,
      createdAt: adminProfile?.createdAt || '2026-01-01T00:00:00.000Z',
      lastLoginAt: new Date().toISOString(),
    };

    await saveAdminProfile(updatedProfile);

    // 3. Update React state immediately
    setAdminProfile(updatedProfile);
  };

  return (
    <AuthContext.Provider value={{ user, adminProfile, isAdmin, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
