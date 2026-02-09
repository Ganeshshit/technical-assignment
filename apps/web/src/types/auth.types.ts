export type User = {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
};

export type AuthResponse = {
  user: User;
  token: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  email: string;
  password: string;
  name: string;
};

// Add these new types
export type UpdateProfileInput = {
  name?: string;
  email?: string;
};

export type ChangePasswordInput = {
  currentPassword: string;
  newPassword: string;
};
