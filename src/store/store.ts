import { create } from 'zustand';

export interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
}

const authStore = create<AuthState>()(set => ({
  token: null,
  isAuthenticated: false,

  login: (email, password) => {},

  logout: () => {}
}));

export default authStore;
