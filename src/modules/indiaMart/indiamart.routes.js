import { Router } from "express";
import { indiaMartWebhook } from "./indiamart.controller.js";

const router = Router();

router.post("/webhook", indiaMartWebhook);

export default router;
