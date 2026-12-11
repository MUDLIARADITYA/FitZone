import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Membership } from '../models/index.js';

dotenv.config();

const DEFAULT_PLANS = [
  {
    name: 'Monthly',
    description: 'Flexible 1-month access to FitZone strength and cardio floor.',
    durationValue: 1,
    durationUnit: 'MONTH',
    price: 999,
    features: ['Gym access', 'Basic workout facilities', 'Locker & shower access'],
    isActive: true,
  },
  {
    name: 'Half-Yearly',
    description: '6 months of full gym access with fitness assessment and tracking.',
    durationValue: 6,
    durationUnit: 'MONTH',
    price: 4999,
    features: ['Gym access', 'Fitness assessment', 'Progress tracking'],
    isActive: true,
  },
  {
    name: 'Annual',
    description: '12 months of complete training access and priority coach support.',
    durationValue: 12,
    durationUnit: 'MONTH',
    price: 8999,
    features: [
      'Gym access',
      'Fitness assessment',
      'Progress tracking',
      'Priority support',
    ],
    isActive: true,
  },
];

async function seedMemberships() {
  const db = await connectDB();
  if (!db.connected) {
    process.exit(1);
  }

  for (const plan of DEFAULT_PLANS) {
    await Membership.findOneAndUpdate(
      { name: plan.name },
      { $setOnInsert: plan },
      { upsert: true, new: true }
    );
  }

  console.log('Default FitZone membership plans ensured in MongoDB.');
  await mongoose.connection.close();
}

seedMemberships().catch(async (err) => {
  console.error('Failed to seed memberships:', err.message);
  await mongoose.connection.close();
  process.exit(1);
});
