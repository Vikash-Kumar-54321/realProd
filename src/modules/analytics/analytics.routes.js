import { Router } from "express";
import { dashboardStats } from "./analytics.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = Router();

// Admin dashboard stats
router.get("/dashboard", protect, dashboardStats);

export default router;
