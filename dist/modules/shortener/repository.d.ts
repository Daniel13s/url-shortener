export declare class ShortenerRepository {
    save(code: string, url: any): Promise<{
        code: string;
        originalUrl: string;
        acess_count: number;
        id: number;
    }>;
    exist(code: string): Promise<{
        code: string;
        originalUrl: string;
        acess_count: number;
        id: number;
    } | null>;
    redirect(code: string): Promise<string>;
    increment(code: string): Promise<{
        code: string;
        originalUrl: string;
        acess_count: number;
        id: number;
    }>;
}
//# sourceMappingURL=repository.d.ts.map