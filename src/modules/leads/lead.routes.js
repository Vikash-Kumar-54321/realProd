import { Router } from "express";
import {
  createLead,
  getLeads,
  updateLeadStatus,
  sendLeadWhatsApp,
} from "./lead.controller.js";

import { protect } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/", protect, createLead);
router.get("/", protect, getLeads);
router.patch("/:id/status", protect, updateLeadStatus);
router.post("/:id/whatsapp", protect, sendLeadWhatsApp);

export default router;
