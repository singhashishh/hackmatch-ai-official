import { Router } from 'express';
import User from '../models/User';
const router = Router();
router.post('/signup', async (req, res) => { try { const user = new (User as any)(req.body); await user.save(); res.status(201).json({message:'Success'}); } catch(err) { res.status(400).json(err); } });
router.post('/login', async (req, res) => { const user = await (User as any).findOne({email: req.body.email, password: req.body.password}); if(user) res.json({message:'Ok', user}); else res.status(401).json('Fail'); });
export default router;
