import dns from 'dns';
import mongoose from 'mongoose';
import { env } from './env.js';

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;
  try {
    if (process.platform === 'win32' && env.mongoUri.startsWith('mongodb+srv://')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    isConnected = true;
    console.log(`[DB] Connected to MongoDB`);
  } catch (err) {
    console.error(`[DB] Connection error:`, err.message);
    throw err;
  }
}
