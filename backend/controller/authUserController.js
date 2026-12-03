
import asyncHandler from "../middleware/asyncHandler.js";
import generateToken from "../utils/createToken.js";

import {
  registerUser,
  loginUser,
  loginWithGoogle,
} from "../services/userService.js";

// Register user
export const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);

  generateToken(res, user.id);

  res.status(201).json({
    success: true,
    message: "User registered successfully.",
    user,
  });
});

// Login with email and password
export const login = asyncHandler(async (req, res) => {
  const user = await loginUser(req.body);

  generateToken(res, user.id);

  res.status(200).json({
    success: true,
    message: "Login successful.",
    user,
  });
});

// Login with Google
export const googleLogin = asyncHandler(async (req, res) => {
  const { idToken } = req.body;

  const user = await loginWithGoogle(idToken);

  generateToken(res, user.id);

  res.status(200).json({
    success: true,
    message: "Google login successful.",
    user,
  });
});

// Logout user
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
});

