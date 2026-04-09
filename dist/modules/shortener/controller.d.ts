import { Request, Response } from "express";
export declare class ShortenerController {
    service: any;
    constructor(service: any);
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    redirect(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=controller.d.ts.map