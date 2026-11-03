import mongoose from "mongoose";
import { dbName } from "../constants.js";

export const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_DB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is not configured");
  }

  try {
    const connection = await mongoose.connect(mongoUri, { dbName });
    console.log("mongoDB connected successfully");
    console.log(connection.connection.host);
  } catch (error) {
    console.error("mongoDB connection error", error);
    throw error;
  }
};
