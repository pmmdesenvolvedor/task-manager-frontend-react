import { api } from "./axios";
import type { AuthToken, LoginInput, RegisterInput } from "@/types/auth";

export const authApi = {
  login: async (data: LoginInput): Promise<AuthToken> => {
    const response = await api.post<AuthToken>("/auth/login", data);
    return response.data;
  },

  register: async (data: RegisterInput): Promise<void> => {
    await api.post("/users", data);
  },
};
