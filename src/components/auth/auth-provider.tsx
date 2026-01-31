'use client';

import {
  createContext,
  useState,
  type ReactNode,
  useCallback,
  useEffect,
} from 'react';
import type { User as AppUser, UserRole } from '@/lib/types';
import { useDoc, useFirebase, useUser, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export type AuthContextType = {
  user: AppUser | null;
  isUserLoading: boolean;
  switchMode: (mode: UserRole) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AppAuthProvider({ children }: { children: ReactNode }) {
  const { user: firebaseUser, isUserLoading: isAuthLoading } = useUser();
  const { firestore } = useFirebase();

  const userDocRef = useMemoFirebase(
    () => (firestore && firebaseUser ? doc(firestore, 'users', firebaseUser.uid) : null),
    [firestore, firebaseUser]
  );
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<AppUser>(userDocRef);

  const switchMode = useCallback(
    (mode: UserRole) => {
      if (userDocRef && userProfile && userProfile.availableRoles.includes(mode)) {
        console.log(`Switching mode to: ${mode}`);
        updateDocumentNonBlocking(userDocRef, { activeMode: mode });
      } else {
        console.error(`Mode ${mode} is not available for this user.`);
      }
    },
    [userDocRef, userProfile]
  );

  const isLoading = isAuthLoading || isProfileLoading;

  return (
    <AuthContext.Provider
      value={{ user: userProfile, isUserLoading: isLoading, switchMode }}
    >
      {children}
    </AuthContext.Provider>
  );
}
