import { Redis } from 'ioredis';

let redisClient: Redis;

export const connectRedis = async (): Promise<void> => {
  const url = process.env.REDIS_URL;
  if (!url) {
    throw new Error('REDIS_URL is not defined');
  }
  redisClient = new Redis(url);
  await redisClient.ping();
  console.log('Connected to Redis');
};

export const getRedisClient = (): Redis => {
  if (!redisClient) {
    throw new Error('Redis client not initialized');
  }
  return redisClient;
};
