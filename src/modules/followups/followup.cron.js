import { processFollowUps } from "./followup.service.js";

export const runFollowUpJob = async () => {
  try {
    console.log("⏰ Running follow-up job...");
    await processFollowUps();
  } catch (error) {
    console.error("❌ Follow-up job failed:", error.message);
  }
};
