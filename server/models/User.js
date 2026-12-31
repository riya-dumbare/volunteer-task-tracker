import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 50 },
    password: { type: String, required: true },
    role: { type: String, enum: ["coordinator", "volunteer"], default: "volunteer" },
    email: {
        type: String, required: true, unique: true, lowercase: true, trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);