import { Router } from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/users/user.routes.js";
import leadRoutes from "./modules/leads/lead.routes.js";
import indiaMartRoutes from "./modules/indiaMart/indiamart.routes.js";
import websiteRoutes from "./modules/websiteLeads/website.routes.js";
import whatsappRoutes from "./modules/whatsapp/whatsapp.routes.js";
import analyticsRoutes from "./modules/analytics/analytics.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/leads", leadRoutes);
router.use("/indiamart", indiaMartRoutes);
router.use("/website", websiteRoutes);
router.use("/whatsapp", whatsappRoutes);
router.use("/analytics", analyticsRoutes);

export default router;
