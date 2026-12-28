import { InferSchemaType, Schema, model } from 'mongoose';

const workoutSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    intensityLevel: { type: String, trim: true },
    scheduledFor: { type: Date },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export type WorkoutDocument = InferSchemaType<typeof workoutSchema>;

const Workout = model<WorkoutDocument>('Workout', workoutSchema);

export default Workout;
