import dotenv from "dotenv";

export const loadEnv = () => {
  dotenv.config();

  if (!process.env.PORT) {
    throw new Error("❌ PORT is not defined in environment variables");
  }

  if (!process.env.MONGO_URI) {
    throw new Error("❌ MONGO_URI is not defined in environment variables");
  }
};