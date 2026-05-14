import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import {
  ensureUserDocument,
  loginWithEmail,
  loginWithGoogle,
  logoutUser,
  resetPassword,
  signupWithEmail,
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        await ensureUserDocument(user);
      } else {
        setProfile(null);
      }
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!currentUser) return undefined;

    const unsubscribe = onSnapshot(doc(db, 'users', currentUser.uid), (snapshot) => {
      setProfile(snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null);
    });

    return unsubscribe;
  }, [currentUser]);

  const value = useMemo(
    () => ({
      currentUser,
      profile,
      authLoading,
      isAdmin: profile?.role === 'admin',
      signup: signupWithEmail,
      login: loginWithEmail,
      loginWithGoogle,
      resetPassword,
      logout: logoutUser,
    }),
    [authLoading, currentUser, profile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
