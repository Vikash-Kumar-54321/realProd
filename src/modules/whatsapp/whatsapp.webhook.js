import { generateAIReply } from "../chatbot/chatbot.engine.js";
import { sendMessageToLead } from "./whatsapp.service.js";
import Lead from "../leads/lead.model.js";
import { shouldAIReply } from "../chatbot/chatbot.utils.js";

export const verifyWebhook = (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
};

export const receiveMessage = async (req, res) => {
  try {
    const entry = req.body.entry?.[0];
    const change = entry?.changes?.[0];
    const message = change?.value?.messages?.[0];

    if (!message?.from || !message?.text?.body) {
      return res.sendStatus(200);
    }

    const fromPhone = message.from;
    const text = message.text.body;

    // Find lead by phone
    const lead = await Lead.findOne({ phone: fromPhone });

    // If no lead, silently ignore for now
    if (!lead) return res.sendStatus(200);

    // Guard: avoid AI if human recently replied (placeholder field)
    if (!shouldAIReply({ lastHumanReplyAt: lead.lastHumanReplyAt })) {
      return res.sendStatus(200);
    }

    const aiReply = await generateAIReply({
      incomingText: text,
      leadContext: { name: lead.name },
    });

    if (aiReply) {
      await sendMessageToLead(lead, aiReply);
    }

    return res.sendStatus(200);
  } catch (err) {
    console.error("❌ WhatsApp webhook AI error:", err.message);
    return res.sendStatus(200); // Meta requires 200 always
  }
};
