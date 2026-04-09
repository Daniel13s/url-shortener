import { reqSchema } from "./schema.js";
import { Request, Response } from "express";

export class ShortenerController {
    constructor(public service: any) {}
    async create(req: Request, res: Response) {
        const {url} = req.body


        const short = await this.service.create(url)

        return res.json(short)
    }
    async redirect(req:Request, res: Response) {
        const {code} = req.params

        const url = await this.service.getByCode(code)

        return res.redirect(url)
    }
}