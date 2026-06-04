import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { RoleName, User } from "../../lib/types";
import { users } from "../../lib/demo-data";

interface AuthContextValue {
  currentUser: User;
  role: RoleName;
  isAuthenticated: boolean;
  loginDemo: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setAuthenticated] = useState(false);
  const currentUser = users[0];

  const value = useMemo<AuthContextValue>(
    () => ({
      currentUser,
      role: currentUser.role,
      isAuthenticated,
      loginDemo: () => setAuthenticated(true),
      logout: () => setAuthenticated(false)
    }),
    [currentUser, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
