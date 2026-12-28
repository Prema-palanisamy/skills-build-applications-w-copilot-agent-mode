import { Router } from 'express';
import User from '../models/User';

const userRoutes = Router();

userRoutes.get('/', async (_req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error: unknown) {
    console.error('Failed to fetch users:', error);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

userRoutes.post('/', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error: unknown) {
    console.error('Failed to create user:', error);
    res.status(400).json({ message: 'Failed to create user' });
  }
});

export default userRoutes;
