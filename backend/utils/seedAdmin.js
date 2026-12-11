import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/index.js';

dotenv.config();

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'FitZone Admin';
  const phone = process.env.ADMIN_PHONE || '+91 80 4123 9876';

  if (!email || !password) {
    console.error(
      'Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env before running seedAdmin.'
    );
    process.exit(1);
  }

  const db = await connectDB();
  if (!db.connected) {
    process.exit(1);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });

  if (existing) {
    existing.role = 'ADMIN';
    existing.status = 'ACTIVE';
    existing.password = password;
    await existing.save();
    console.log(`Updated ADMIN account credentials for: ${normalizedEmail}`);
  } else {
    await User.create({
      name,
      email: normalizedEmail,
      phone,
      password,
      role: 'ADMIN',
      status: 'ACTIVE',
    });
    console.log(`Created ADMIN account: ${normalizedEmail}`);
  }

  await mongoose.connection.close();
}

seedAdmin().catch(async (err) => {
  console.error('Failed to seed admin:', err.message);
  await mongoose.connection.close();
  process.exit(1);
});
