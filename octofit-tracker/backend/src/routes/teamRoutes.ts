import { Router } from 'express';
import Team from '../models/Team';

const teamRoutes = Router();

teamRoutes.get('/', async (_req, res) => {
  try {
    const teams = await Team.find().populate('members').sort({ createdAt: -1 });
    res.json(teams);
  } catch (error: unknown) {
    console.error('Failed to fetch teams:', error);
    res.status(500).json({ message: 'Failed to fetch teams' });
  }
});

teamRoutes.post('/', async (req, res) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json(team);
  } catch (error: unknown) {
    console.error('Failed to create team:', error);
    res.status(400).json({ message: 'Failed to create team' });
  }
});

export default teamRoutes;
