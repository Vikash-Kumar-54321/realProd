import { scheduleFollowUp } from "./followup.service.js";

export const scheduleInitialFollowUp = async (lead) => {
  // Example: follow up after 10 minutes
  const message = `Hi ${lead.name || ""}, just following up on your inquiry. Let us know if you need any help 😊`;

  await scheduleFollowUp(lead._id, message, 10);
};
