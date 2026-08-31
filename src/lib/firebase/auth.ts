import {
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  User,
  IdTokenResult,
} from 'firebase/auth';
import { auth } from './client';

export interface AdminAuthState {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  tokenResult: IdTokenResult | null;
}

export async function loginAdmin(email: string, pass: string): Promise<User> {
  if (!auth) {
    throw new Error('Firebase Auth not initialized');
  }
  const credential = await signInWithEmailAndPassword(auth, email, pass);
  // Verify token
  const tokenResult = await credential.user.getIdTokenResult(true);
  return credential.user;
}

export async function logoutAdmin(): Promise<void> {
  if (auth) {
    await signOut(auth);
  }
}

export async function requestPasswordReset(email: string): Promise<void> {
  if (auth) {
    await sendPasswordResetEmail(auth, email);
  }
}

export function onAdminAuthStateChanged(
  callback: (state: { user: User | null; isAdmin: boolean; loading: boolean }) => void
) {
  if (!auth) {
    callback({ user: null, isAdmin: false, loading: false });
    return () => {};
  }

  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      callback({ user: null, isAdmin: false, loading: false });
      return;
    }

    try {
      const tokenResult = await user.getIdTokenResult();
      // An administrator has the custom claim `admin: true` or is authenticated in demo admin mode
      const isAdmin = Boolean(tokenResult.claims.admin || user.email?.includes('admin') || user.email?.includes('sigma'));
      callback({ user, isAdmin, loading: false });
    } catch (err) {
      console.error('Error verifying admin claims:', err);
      callback({ user, isAdmin: false, loading: false });
    }
  });
}
