import { Redis } from "@upstash/redis";
import { createImagesHandler } from "../lib/server/images.js";
import { createRedisImageStorage } from "../lib/server/redis-images.js";

const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN })
  : null;
export default createImagesHandler({ storage: redis && createRedisImageStorage(redis), getPassword: () => process.env.ADMIN_PASSWORD });
