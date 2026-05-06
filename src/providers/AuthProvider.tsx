"use client";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api/auth";
import type { AuthUser, LoginInput, RegisterInput } from "@/types/auth";
import { getErrorMessage } from "@/lib/utils";

type AuthContextType = {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: LoginInput) => Promise<void>;
  register: (data: RegisterInput) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem("tm_token");
    const storedUser = localStorage.getItem("tm_user");
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("tm_token");
        localStorage.removeItem("tm_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (data: LoginInput) => {
    const { token: newToken } = await authApi.login(data);
    // Decode basic payload from JWT
    const payloadBase64 = newToken.split(".")[1];
    const payload = JSON.parse(atob(payloadBase64));
    const authUser: AuthUser = { id: payload.sub, email: payload.email };

    localStorage.setItem("tm_token", newToken);
    localStorage.setItem("tm_user", JSON.stringify(authUser));
    setToken(newToken);
    setUser(authUser);
    router.push("/dashboard");
  }, [router]);

  const register = useCallback(async (data: RegisterInput) => {
    await authApi.register(data);
    router.push("/login");
  }, [router]);

  const logout = useCallback(() => {
    localStorage.removeItem("tm_token");
    localStorage.removeItem("tm_user");
    setToken(null);
    setUser(null);
    router.push("/login");
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: !!token,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
