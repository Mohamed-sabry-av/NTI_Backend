import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },
    password:{
      type:String,
      required:true
    }
    ,
    track: {
      type: String,
      enum: ["Backend", "Frontend", "AI"],
    },
    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "student",
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model("User", userSchema);
