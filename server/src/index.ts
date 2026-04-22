import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import authRoutes from './routes/auth';
import User from './models/User';

// --- 1. SETUP & REAL-TIME CONFIG ---
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "http://localhost:5173" }
});

app.use(cors());
app.use(express.json());

// --- 2. CONSOLIDATED DATABASE MODELS ---
const Hackathon = mongoose.models.Hackathon || mongoose.model('Hackathon', new mongoose.Schema({
  title: String, description: String, date: String, location: String
}));

const Project = mongoose.models.Project || mongoose.model('Project', new mongoose.Schema({
  title: String, author: String, tags: [String], stars: Number, github: String
}));

const Notification = mongoose.models.Notification || mongoose.model('Notification', new mongoose.Schema({
  sender: String, 
  senderEmail: String, 
  receiver: String, 
  message: String, 
  status: { type: String, default: "pending" }, 
  type: { type: String, default: "invite" },
  createdAt: { type: Date, default: Date.now }
}));

// --- 3. ALL API ENDPOINTS ---

app.use('/api', authRoutes);

// Discovery Grid: Fetch hackers
app.get('/api/users', async (req: Request, res: Response) => {
  try {
    const data = await (User as any).find({}, '-password');
    res.json(data);
  } catch (err) { res.status(500).json({ error: "Access Denied" }); }
});

// Mission Control: Get Hackathons
app.get('/api/hackathons', async (req: Request, res: Response) => {
  try {
    const data = await (Hackathon as any).find();
    res.json(data);
  } catch (err) { res.status(500).json({ error: "Fetch Error" }); }
});

// Vault Control: Sync Repositories
app.get('/api/projects', async (req: Request, res: Response) => {
  try {
    const data = await (Project as any).find();
    res.json(data);
  } catch (err) { res.status(500).json({ error: "Vault locked" }); }
});

app.post('/api/projects', async (req: Request, res: Response) => {
  try {
    const p = new (Project as any)(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) { res.status(400).json({ error: "Deployment failed" }); }
});

// --- NEW FEATURE: MISSION PROPOSALS (PITCH) ---
app.post('/api/proposals', async (req: Request, res: Response) => {
    try {
      const { sender, senderEmail, receiverEmail, projectTitle, message } = req.body;
      const proposal = new (Notification as any)({
        sender,
        senderEmail,
        receiver: receiverEmail,
        message: `MISSION PITCH [${projectTitle.toUpperCase()}]: ${message}`,
        type: "proposal"
      });
      await proposal.save();
      // Real-time ping to the target hacker
      io.emit(`notification-${receiverEmail}`, proposal);
      res.json({ message: "Proposal broadcasted successfully!" });
    } catch (err) { res.status(500).json({ error: "Transmission lost." }); }
});

// Get Signals/Notifications
app.get('/api/notifications/:email', async (req: Request, res: Response) => {
    const list = await (Notification as any).find({ receiver: req.params.email, status: "pending" });
    res.json(list);
});

// Reset System Data
app.get('/api/seed', async (req: Request, res: Response) => {
  await (Hackathon as any).deleteMany({});
  await (Hackathon as any).insertMany([
    { title: "Grid Summit 2025", description: "Elite level AI mission.", date: "Feb 20", location: "Global" },
    { title: "Hyperdrive 2.0", description: "Vercel style hacking.", date: "Mar 05", location: "Cyber-Space" }
  ]);
  res.send("Grid Database Refilled! 🌊");
});

// --- 4. ENGINE HEARTBEAT ---
io.on("connection", (socket) => {
  console.log("Hacker Initialized:", socket.id);
  socket.on("send_message", (data) => io.emit("receive_message", data));
  socket.on("disconnect", () => console.log("Hacker Offline."));
});

// --- 5. INITIALIZE SERVER ---
const MONGO_URI = 'mongodb://127.0.0.1:27017/hackmatch';

mongoose.connect(MONGO_URI)
  .then(() => console.log("GRID DATABASE CONNECTED 🛡️"))
  .catch(err => console.log("DB ERROR:", err));

const PORT = 5000;
httpServer.listen(PORT, () => {
  console.log(`THE GRID IS ALIVE AT PORT ${PORT} 🚀`);
});
// --- 100 INDIAN HACKERS GENERATOR (Run: http://localhost:5000/api/seed-100) ---
app.get('/api/seed-100', async (req: Request, res: Response) => {
  try {
    const firstNames = ["Arjun", "Aditi", "Rohan", "Priya", "Sameer", "Ishan", "Sanya", "Vikram", "Neha", "Aarav", "Kabir", "Meera", "Siddharth", "Zoya"];
    const lastNames = ["Sharma", "Verma", "Iyer", "Khan", "Deshmukh", "Gupta", "Malhotra", "Reddy", "Patel", "Singh", "Das", "Roy", "Nair"];
    const skillsList = ["React", "Node.js", "Python", "AI", "Figma", "Solidity", "Kotlin", "Swift", "Go", "TypeScript", "AWS"];

    const hackers = [];

    for (let i = 0; i < 100; i++) {
      const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const username = `${fName}_${lName}_${i}`;
      
      hackers.push({
        username: username,
        email: `${username}@hacker.in`.toLowerCase(),
        password: "123", // Testing password
        bio: `Full-Stack dev from India specialized in ${skillsList[Math.floor(Math.random() * skillsList.length)]}. Loves to build fast and win big.`,
        skills: [skillsList[Math.floor(Math.random() * skillsList.length)], skillsList[Math.floor(Math.random() * skillsList.length)]],
        github: `https://github.com/${username}`,
        linkedin: `https://linkedin.com/in/${username}`,
        points: Math.floor(Math.random() * 5000)
      });
    }

    await (User as any).deleteMany({}); // Purana data clear
    await (User as any).insertMany(hackers);
    res.send("<h1>THE GRID IS NOW FULL! 100 INDIAN HACKERS SYNCED! 🇮🇳📡🔥</h1>");
  } catch (err) {
    res.status(500).send("Database overcharged! Try again.");
  }
});

// Update Profile API
app.put('/api/users/update', async (req: Request, res: Response) => {
    try {
      const { email, bio, skills } = req.body;
      const user = await (User as any).findOneAndUpdate({ email }, { bio, skills }, { new: true });
      res.json({ user, message: "Sync successful" });
    } catch (err) { res.status(500).json({ error: "Update fail" }); }
});