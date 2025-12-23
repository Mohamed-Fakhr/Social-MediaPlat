import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
async function connectToDatabase() {
  await mongoose.connect(process.env.MONGO_URL as string, {});
}

export default connectToDatabase;
