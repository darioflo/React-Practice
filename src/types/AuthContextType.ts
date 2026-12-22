export interface AuthContextType {
  token: string | null;
  setToken: (token: string | null) => void;
  login: (email: string, password: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}
