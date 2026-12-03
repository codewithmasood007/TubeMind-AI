
import express from "express";

import {
  getAllUsers,
  getCurrentUserProfile,
  updateCurrentUserProfile,
  getUserById,
  updateUserById,
  deleteUserById,
} from "../controller/userController.js";

import {
  authenticate,
  authorizeAdmin,
} from "../middleware/authmiddleware.js";

const router = express.Router();

// Logged-in user's profile
router.route("/profile")
  .get(authenticate, getCurrentUserProfile)
  .put(authenticate, updateCurrentUserProfile);

// Admin-only user management
router.route("/")
  .get(authenticate, authorizeAdmin, getAllUsers);

router.route("/:id")
  .get(authenticate, authorizeAdmin, getUserById)
  .put(authenticate, authorizeAdmin, updateUserById)
  .delete(authenticate, authorizeAdmin, deleteUserById);

export default router;
