import { User } from "./auth.model";
import { hashPassword, comparePassword } from "../../utils/hash";
import { signToken } from "../../utils/jwt";
import { HttpError } from "../../errors";
import type { RegisterInput, LoginInput } from "./auth.schema";
import type { AuthResponse, UserResponse, IUser } from "./auth.types";

// * Convert DB user → API safe user

function toUserResponse(user: IUser): UserResponse {
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name,
    createdAt: user.createdAt,
  };
}

//! * REGISTER

export async function register(input: RegisterInput): Promise<AuthResponse> {
  const email = input.email.toLowerCase().trim();

  // !1. Check existing
  const existingUser = await User.findOne({ email }).lean();
  if (existingUser) {
    throw new HttpError(409, "CONFLICT", "User already exists");
  }

  //! 2. Hash password
  const hashedPassword = await hashPassword(input.password);

  //! 3. Create
  const user = await User.create({
    email,
    password: hashedPassword,
    name: input.name.trim(),
  });

  //! 4. Token
  const token = signToken({
    userId: user._id.toString(),
    email: user.email,
  });

  return {
    user: toUserResponse(user.toObject()),
    token,
  };
}

// * LOGIN

export async function login(input: LoginInput): Promise<AuthResponse> {
  const email = input.email.toLowerCase().trim();

  //! 1. Select password explicitly
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new HttpError(401, "UNAUTHORIZED", "Invalid credentials");
  }

  //! 2. Compare password
  const isValid = await comparePassword(input.password, user.password);
  if (!isValid) {
    throw new HttpError(401, "UNAUTHORIZED", "Invalid credentials");
  }

  //! 3. Token
  const token = signToken({
    userId: user._id.toString(),
    email: user.email,
  });

  return {
    user: toUserResponse(user.toObject()),
    token,
  };
}

export async function getUserProfile(userId: string): Promise<UserResponse> {
  const user = await User.findById(userId);
  if (!user) {
    throw new HttpError(404, "NOT_FOUND", "User not found");
  }
  return toUserResponse(user.toObject());
}

export async function updateUserProfile(
  userId: string,
  updateData: Partial<{ name: string; email: string; password: string }>,
): Promise<UserResponse> {
  const user = await User.findById(userId).select("+password");
  if (!user) {
    throw new HttpError(404, "NOT_FOUND", "User not found");
  }
  if (updateData.name) {
    user.name = updateData.name.trim();
  }
  if (updateData.email) {
    const email = updateData.email.toLowerCase().trim();
    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser._id.toString() !== userId) {
      throw new HttpError(409, "CONFLICT", "Email already in use");
    }
    user.email = email;
  }
  if (updateData.password) {
    user.password = await hashPassword(updateData.password);
  }
  await user.save();
  return toUserResponse(user.toObject());
}
