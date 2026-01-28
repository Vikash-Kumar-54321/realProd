import { Router } from "express";
import { websiteLead } from "./website.controller.js";

const router = Router();

// Public endpoint (website users have no JWT)
router.post("/submit", websiteLead);

export default router;
