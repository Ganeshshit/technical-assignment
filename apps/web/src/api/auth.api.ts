import type {
  AuthResponse,
  LoginInput,
  RegisterInput,
  UpdateProfileInput,
  ChangePasswordInput,
  User,
} from "../types/auth.types";
import { BaseApi } from "./base.api";

class AuthApi extends BaseApi {
  register(data: RegisterInput) {
    return this.request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  login(data: LoginInput) {
    return this.request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  updateProfile(data: UpdateProfileInput) {
    return this.request<User>("/auth/profile", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  changePassword(data: ChangePasswordInput) {
    return this.request<{ message: string }>("/auth/password", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  healthCheck() {
    return this.request<{ status: string; timestamp: string }>("/health", {
      headers: { "Content-Type": "application/json" },
    });
  }
}

export const authApi = new AuthApi();
