import asyncHandler from "../middleware/asyncHandler.js";

import {
  getAdminDashboardStats,
  getDailyActiveUsers,
  getUserRegistrationMethods,
} from "../repositories/adminDashboardRepository.js";
import {
  findLatestDashboardChats,
} from "../repositories/chatRepository.js";

export const getAdminDashboard = asyncHandler(async (req, res) => {
  const stats = await getAdminDashboardStats();

  return res.status(200).json({
    success: true,
    data: stats,
  });
});

export const getLatestDashboardChats = asyncHandler(async (req, res) => {
  const chats = await findLatestDashboardChats();

  return res.status(200).json({
    success: true,
    data: chats,
  });
});

export const getDailyActiveUsersController = asyncHandler(
  async (req, res) => {
    const data = await getDailyActiveUsers();

    return res.status(200).json({
      success: true,
      data,
    });
  }
);

export const getUserRegistrationMethodsController = asyncHandler(
  async (req, res) => {
    const data = await getUserRegistrationMethods();

    return res.status(200).json({
      success: true,
      data,
    });
  }
);