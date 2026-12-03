
import asyncHandler from "../middleware/asyncHandler.js";
import {
  getUserDashboardStats,
} from "../repositories/videoRepository.js";

export const getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await getUserDashboardStats(req.user.id);

  return res.status(200).json({
    success: true,
    data: stats,
  });
});