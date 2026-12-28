import { Router } from 'express';
import Workout from '../models/Workout';

const workoutRoutes = Router();

workoutRoutes.get('/', async (_req, res) => {
  try {
    const workouts = await Workout.find().populate('user').sort({ createdAt: -1 });
    res.json(workouts);
  } catch (error: unknown) {
    console.error('Failed to fetch workouts:', error);
    res.status(500).json({ message: 'Failed to fetch workouts' });
  }
});

workoutRoutes.post('/', async (req, res) => {
  try {
    const workout = await Workout.create(req.body);
    res.status(201).json(workout);
  } catch (error: unknown) {
    console.error('Failed to create workout:', error);
    res.status(400).json({ message: 'Failed to create workout' });
  }
});

export default workoutRoutes;
