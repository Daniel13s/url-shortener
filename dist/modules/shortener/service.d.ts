export declare class ShortenerService {
    repository: any;
    constructor(repository: any);
    create(url: string): Promise<{
        shortUrl: string;
    }>;
    getByCode(code: string): Promise<any>;
}
//# sourceMappingURL=service.d.ts.map