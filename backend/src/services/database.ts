import mongoose from 'mongoose';

export const connectDatabase = async (): Promise<void> => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is not defined');
  }
  await mongoose.connect(uri, {
    autoIndex: true,
    maxPoolSize: 20,
    serverSelectionTimeoutMS: 5000,
  });
  console.log('Connected to MongoDB');
};
