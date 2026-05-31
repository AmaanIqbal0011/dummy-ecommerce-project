import mongoose from "mongoose";
import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
});

userSchema.methods.setPassword = function (password) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  this.password = `${salt}:${derived}`;
};

userSchema.methods.validatePassword = function (password) {
  if (!this.password) return false;
  const [salt, storedHash] = this.password.split(":");
  if (!salt || !storedHash) return false;

  const derivedHash = scryptSync(password, salt, 64).toString("hex");
  return timingSafeEqual(Buffer.from(storedHash, "hex"), Buffer.from(derivedHash, "hex"));
};

export default mongoose.models.User || mongoose.model("User", userSchema);
