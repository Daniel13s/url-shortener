import { Router } from "express";
import { makeShortenerController } from "../modules/shortener/factory.js";
export const route = Router();
const controller = makeShortenerController();
route.post("/shorten", controller.create.bind(controller));
route.get("/:code", controller.redirect.bind(controller));
//# sourceMappingURL=shortener.routes.js.map