import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({ username: String, email: { type: String, unique: true }, password: String, skills: [String], bio: String, github: String, linkedin: String, points: { type: Number, default: 100 } });
export default mongoose.models.User || mongoose.model('User', UserSchema);
