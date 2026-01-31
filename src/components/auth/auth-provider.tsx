'use client';

import { createContext, useState, type ReactNode, useCallback } from 'react';
import type { User, UserRole } from '@/lib/types';

export type AuthContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
  switchMode: (mode: UserRole) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for demonstration
const mockUser: User = {
  uid: 'user-123',
  displayName: 'Chris Circular',
  email: 'chris.circular@example.com',
  availableRoles: ['donor', 'recycler', 'artist'],
  activeMode: 'donor',
  location: { latitude: 34.0522, longitude: -118.2437 }, // Los Angeles
  isCertified: true, // This user is a certified recycler
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(mockUser);

  const switchMode = useCallback((mode: UserRole) => {
    setUser(currentUser => {
      if (!currentUser || !currentUser.availableRoles.includes(mode)) {
        console.error(`Mode ${mode} is not available for this user.`);
        return currentUser;
      }
      // In a real app, this would also update the user document in Firestore.
      console.log(`Switching mode to: ${mode}`);
      return { ...currentUser, activeMode: mode };
    });
  }, []);


  return (
    <AuthContext.Provider value={{ user, setUser, switchMode }}>
      {children}
    </AuthContext.Provider>
  );
}
