import { MongoClient } from 'mongodb';
import { RedisClientType } from 'redis';

declare global {
  // 'var' use karna zaroori hai taaki ye global scope mein attach ho sake
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  var _redisClient: RedisClientType | undefined;
}

export {};