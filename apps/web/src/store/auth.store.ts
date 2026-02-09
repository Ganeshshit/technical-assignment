import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  User,
  AuthResponse,
  LoginInput,
  RegisterInput,
  UpdateProfileInput,
  ChangePasswordInput,
} from "../types/auth.types";
import { authApi } from "../api/auth.api";

type AuthState = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
};

type AuthActions = {
  login: (data: LoginInput) => Promise<void>;
  register: (data: RegisterInput) => Promise<void>;
  logout: () => void;
  updateProfile: (data: UpdateProfileInput) => Promise<void>;
  changePassword: (data: ChangePasswordInput) => Promise<void>;
  clearError: () => void;
};

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (data) => {
        set({ isLoading: true, error: null });

        try {
          const response: AuthResponse = await authApi.login(data);

          set({
            user: response.user,
            token: response.token,
            isLoading: false,
          });
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : "Login failed";
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      register: async (data) => {
        set({ isLoading: true, error: null });

        try {
          const response: AuthResponse = await authApi.register(data);

          set({
            user: response.user,
            token: response.token,
            isLoading: false,
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Registration failed";
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      updateProfile: async (data) => {
        set({ isLoading: true, error: null });

        try {
          const updatedUser = await authApi.updateProfile(data);

          set({
            user: updatedUser,
            isLoading: false,
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to update profile";
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      changePassword: async (data) => {
        set({ isLoading: true, error: null });

        try {
          await authApi.changePassword(data);
          set({ isLoading: false });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to change password";
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      logout: () =>
        set({
          user: null,
          token: null,
          error: null,
        }),

      clearError: () => set({ error: null }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    },
  ),
);
