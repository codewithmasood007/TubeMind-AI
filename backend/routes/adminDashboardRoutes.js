import express from "express";

import {
  getAdminDashboard,
  getLatestDashboardChats,
  getDailyActiveUsersController,
  getUserRegistrationMethodsController,
} from "../controller/adminDashboardController.js";

import {
  authenticate,
  authorizeAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/stats",
  authenticate,
  authorizeAdmin,
  getAdminDashboard
);

router.get(
  "/latest-chats",
  authenticate,
  authorizeAdmin,
  getLatestDashboardChats
);

router.get(
  "/daily-active-users",
  authenticate,
  authorizeAdmin,
  getDailyActiveUsersController
);


router.get(
  "/registration-methods",
  authenticate,
  authorizeAdmin,
  getUserRegistrationMethodsController
);



export default router;