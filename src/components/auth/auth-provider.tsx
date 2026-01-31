'use client';

import { createContext, useState, type ReactNode } from 'react';
import type { User } from '@/lib/types';

export type AuthContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const mockUsers = {
  donor: {
    uid: 'donor-123',
    displayName: 'Jane Donor',
    email: 'jane.donor@example.com',
    role: 'donor',
    location: { latitude: 34.0522, longitude: -118.2437 }, // Los Angeles
    isCertified: false,
  },
  recycler: {
    uid: 'recycler-456',
    displayName: 'Eco Recyclers Inc.',
    email: 'contact@ecorecyclers.com',
    role: 'recycler',
    location: { latitude: 40.7128, longitude: -74.0060 }, // New York
    isCertified: true,
  },
  artist: {
    uid: 'artist-789',
    displayName: 'Art Bot',
    email: 'art.bot@example.com',
    role: 'artist',
    location: { latitude: 41.8781, longitude: -87.6298 }, // Chicago
    isCertified: false,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  // Default to the certified recycler for demo purposes to show all features
  const [user, setUser] = useState<User | null>(mockUsers.recycler);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
