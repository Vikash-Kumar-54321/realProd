import { Router } from "express";
import { verifyWebhook, receiveMessage } from "./whatsapp.webhook.js";

const router = Router();

// Webhook verification (GET)
router.get("/webhook", verifyWebhook);

// Incoming messages (POST)
router.post("/webhook", receiveMessage);

export default router;
