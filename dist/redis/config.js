import * as IORedis from "ioredis";
const Redis = IORedis.default;
export const redis = new Redis({
    host: "127.0.0.1",
    port: 6379,
});
//# sourceMappingURL=config.js.map