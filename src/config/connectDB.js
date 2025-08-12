import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";

export const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log("DB URI", process.env.MONGODB_URI);
  } catch (error) {
    console.log("Failed to Connect Mongodb! ", error);
    process.exit(1);
  }
};
