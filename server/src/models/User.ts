import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: { type: String, default: "anonymous" },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  skills: { type: [String], default: [] },
  bio: { type: String, default: "" },
  github: { type: String, default: "" },
  linkedin: { type: String, default: "" },
  points: { type: Number, default: 0 }
});

export default mongoose.models.User || mongoose.model('User', UserSchema);