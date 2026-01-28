import FollowUp from "./followup.model.js";
import Lead from "../leads/lead.model.js";
import { sendMessageToLead } from "../whatsapp/whatsapp.service.js";

export const processFollowUps = async () => {
  const now = new Date();

  const pendingFollowUps = await FollowUp.find({
    status: "pending",
    scheduledAt: { $lte: now },
  }).populate("lead");

  for (const followup of pendingFollowUps) {
    if (!followup.lead) continue;

    await sendMessageToLead(followup.lead, followup.message);

    followup.status = "sent";
    await followup.save();
  }
};

export const scheduleFollowUp = async (leadId, message, delayInMinutes) => {
  const scheduledAt = new Date(
    Date.now() + delayInMinutes * 60 * 1000
  );

  return await FollowUp.create({
    lead: leadId,
    message,
    scheduledAt,
  });
};
