import { getDashboardStats } from "./analytics.service.js";

export const dashboardStats = async (req, res, next) => {
  try {
    const stats = await getDashboardStats();

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};
