import * as IORedis from "ioredis";

const  Redis = IORedis.default as unknown as new (...args: any[]) => any

export const redis = new Redis({
  host: "127.0.0.1",
  port: 6379,
});
