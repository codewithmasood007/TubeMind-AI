
import asyncHandler from "../middleware/asyncHandler.js";

import {
  getAllUsers as getAllUsersService,
  getCurrentUserProfile as getCurrentUserProfileService,
  updateCurrentUserProfile as updateCurrentUserProfileService,
  getUserById as getUserByIdService,
  deleteUserById as deleteUserByIdService,
  updateUserById as updateUserByIdService,
} from "../services/userService.js";

// Get all users (Admin)
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await getAllUsersService();

  res.status(200).json({
    success: true,
    users,
  });
});

// Get logged-in user's profile
export const getCurrentUserProfile = asyncHandler(async (req, res) => {
  const user = await getCurrentUserProfileService(req.user.id);

  res.status(200).json({
    success: true,
    user,
  });
});

// Update logged-in user's profile
export const updateCurrentUserProfile = asyncHandler(async (req, res) => {
  const updatedUser = await updateCurrentUserProfileService(
    req.user.id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Profile updated successfully.",
    user: updatedUser,
  });
});

// Get a specific user by ID (Admin)
export const getUserById = asyncHandler(async (req, res) => {
  const user = await getUserByIdService(req.params.id);

  res.status(200).json({
    success: true,
    user,
  });
});

// Update another user's details (Admin)
export const updateUserById = asyncHandler(async (req, res) => {
  const updatedUser = await updateUserByIdService(
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "User updated successfully.",
    user: updatedUser,
  });
});

// Delete a user (Admin)
export const deleteUserById = asyncHandler(async (req, res) => {
  const deletedUser = await deleteUserByIdService(req.params.id);

  res.status(200).json({
    success: true,
    message: "User deleted successfully.",
    user: deletedUser,
  });
});
