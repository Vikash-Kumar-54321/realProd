import { sendWhatsAppMessage } from "./whatsapp.sender.js";

export const sendMessageToLead = async (lead, message) => {
  if (!lead.phone) {
    throw new Error("Lead phone number missing");
  }

  return await sendWhatsAppMessage({
    to: lead.phone,
    message,
  });
};
