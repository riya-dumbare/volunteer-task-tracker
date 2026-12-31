import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";

await connectDB();
const password = await bcrypt.hash("testpass123", 10);
for (const [name, email, role] of [
  ["Coordinator", "coord@example.com", "coordinator"],
  ["Test Volunteer", "vol@example.com", "volunteer"],
]) {
  await User.updateOne({ email }, { name, password, role }, { upsert: true });
}
console.log("Demo accounts ready");
await mongoose.disconnect();