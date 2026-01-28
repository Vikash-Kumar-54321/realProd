import app from "./app.js";
import connectDB from "./config/db.js";
import { loadEnv } from "./config/env.js";
import { startJobs } from "./jobs/index.js";

const startServer = async () => {
  try {
    loadEnv();
    await connectDB();
    startJobs();

    const PORT = process.env.PORT;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();