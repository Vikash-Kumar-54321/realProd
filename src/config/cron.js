import cron from "node-cron";
import { runFollowUpJob } from "../modules/followups/followup.cron.js";

export const startCronJobs = () => {
  cron.schedule("*/1 * * * *", async () => {
    await runFollowUpJob();
  });
};
