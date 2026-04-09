import { ShortenerController } from "./controller.js";
import { ShortenerRepository } from "./repository.js";
import { ShortenerService } from "./service.js";
export function makeShortenerController() {
    const repository = new ShortenerRepository();
    const service = new ShortenerService(repository);
    const controller = new ShortenerController(service);
    return controller;
}
//# sourceMappingURL=factory.js.map