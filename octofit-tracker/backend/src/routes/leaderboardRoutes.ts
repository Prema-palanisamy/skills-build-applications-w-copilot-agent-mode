import { Router } from 'express';
import Activity from '../models/Activity';

const leaderboardRoutes = Router();

leaderboardRoutes.get('/', async (_req, res) => {
  try {
    const leaderboard = await Activity.aggregate([
      {
        $group: {
          _id: '$user',
          totalPoints: { $sum: '$points' },
          totalActivities: { $sum: 1 },
        },
      },
      { $sort: { totalPoints: -1 } },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      {
        $project: {
          _id: 0,
          userId: '$_id',
          name: '$user.name',
          email: '$user.email',
          totalPoints: 1,
          totalActivities: 1,
        },
      },
    ]);

    res.json(leaderboard);
  } catch (error: unknown) {
    console.error('Failed to fetch leaderboard:', error);
    res.status(500).json({ message: 'Failed to fetch leaderboard' });
  }
});

export default leaderboardRoutes;
