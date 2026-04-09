export class ShortenerController {
    constructor(service) {
        this.service = service;
    }
    async create(req, res) {
        const { url } = req.body;
        const short = await this.service.create(url);
        return res.json(short);
    }
    async redirect(req, res) {
        const { code } = req.params;
        const url = await this.service.getByCode(code);
        return res.redirect(url);
    }
}
//# sourceMappingURL=controller.js.map