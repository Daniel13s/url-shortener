import { redis } from "../../redis/config.js";
import { generateBase62 } from "../../utils/base62.js";
export class ShortenerService {
    constructor(repository) {
        this.repository = repository;
    }
    async create(url) {
        if (!url.startsWith("http")) {
            throw new Error("Invalid URL");
        }
        let code;
        do {
            code = generateBase62();
        } while (await this.repository.exist(code));
        await this.repository.save(code, {
            code,
            originalUrl: url,
            acess_count: 0,
        });
        return {
            shortUrl: `http://localhost:3000/${code}`,
        };
    }
    async getByCode(code) {
        const cached = await redis.get(code);
        if (cached !== null) {
            this.repository.increment(code);
            return cached;
        }
        const data = await this.repository.redirect(code);
        if (!data) {
            throw new Error("Not found");
        }
        await redis.set(code, data);
        return data;
    }
}
//# sourceMappingURL=service.js.map