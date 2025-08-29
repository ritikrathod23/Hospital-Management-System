import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "doctor"],
      default: "user",
    },
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },

    // patient details 
    age: { type: Number },
    gender: { type: String, enum: ["Male", "Female", "Other"] },
    
    //doctors details
    specialization: { type: String },
    department: { type: String },
    availableSlots: [
      {
        date: String, // e.g. "2025-08-29"
        time: String, // e.g. "10:30 AM"
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
