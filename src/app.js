import express from "express";
import cors from "cors";
import morgan from "morgan";

import routes from "./routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

// Global middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// API routes
app.use("/api", routes);

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Smart ShopFollow backend is running",
  });
});

// Global error handler
app.use(errorHandler);

export default app;