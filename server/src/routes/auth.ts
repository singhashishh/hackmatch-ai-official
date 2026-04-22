import { Router } from 'express';
import User from '../models/User';
const router = Router();

// SIGNUP
router.post('/signup', async (req: any, res: any) => {
  try {
    console.log("Recieved Registration Request:", req.body); // Check Terminal!
    const newUser = new (User as any)(req.body);
    await newUser.save();
    res.status(201).json({ message: "SUCCESS" });
  } catch (err: any) {
    console.error("Database Save Error:", err.message);
    res.status(400).json({ message: "EMAIL_ALREADY_EXISTS" });
  }
});

// LOGIN
router.post('/login', async (req: any, res: any) => {
  try {
    const { email, password } = req.body;
    console.log("Login Login Attempt:", email);
    const user = await (User as any).findOne({ email, password });
    if (user) {
      res.json({ message: "OK", user });
    } else {
      res.status(401).json({ message: "INVALID_KEY_OR_IDENTITY" });
    }
  } catch (err) {
    res.status(500).json({ message: "GRID_ERROR" });
  }
});

export default router;