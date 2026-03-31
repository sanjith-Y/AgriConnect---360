import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Role = 'farmer' | 'merchant' | 'admin';

interface User {
  id: string;
  name: string;
  role: Role;
  phone: string;
  location: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => set({ user, token, isAuthenticated: true }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
    }),
    {
      name: 'agriconnect-auth',
    }
  )
);
