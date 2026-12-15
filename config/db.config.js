import "dotenv/config"
import mongoose from "mongoose";

export default function connectDB() {
  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    throw new Error("MongoURI is empty");
  }

  return mongoose.connect(mongoURI);
}
