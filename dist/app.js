import express from "express";
import { route } from "./routes/shortener.routes.js";
export const app = express();
app.use(express.json());
app.use(route);
app.use((err, req, res, next) => {
    console.log(err);
    res.status(500).json({ error: "Internal server error" });
});
//# sourceMappingURL=app.js.map