import axios from "axios";
import { whatsappConfig } from "../../config/whatsapp.js";

export const sendWhatsAppMessage = async ({ to, message }) => {
  const url = `${whatsappConfig.baseUrl}/${whatsappConfig.phoneNumberId}/messages`;

  const payload = {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body: message },
  };
  console.log("📲 WhatsApp send →", {
  to,
  phoneId: process.env.WHATSAPP_PHONE_NUMBER_ID,
  });

  const response = await axios.post(url, payload, {
    headers: {
      Authorization: `Bearer ${whatsappConfig.token}`,
      "Content-Type": "application/json",
    },
  });

  return response.data;
};
