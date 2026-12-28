import { Router } from 'express';
import Activity from '../models/Activity';

const activityRoutes = Router();

activityRoutes.get('/', async (_req, res) => {
  try {
    const activities = await Activity.find().populate('user').sort({ performedAt: -1 });
    res.json(activities);
  } catch (error: unknown) {
    console.error('Failed to fetch activities:', error);
    res.status(500).json({ message: 'Failed to fetch activities' });
  }
});

activityRoutes.post('/', async (req, res) => {
  try {
    const activity = await Activity.create(req.body);
    res.status(201).json(activity);
  } catch (error: unknown) {
    console.error('Failed to create activity:', error);
    res.status(400).json({ message: 'Failed to create activity' });
  }
});

export default activityRoutes;
