import express, { NextFunction, Request, Response } from "express"
import { route } from "./routes/shortener.routes.js"

export const app = express()
app.use(express.json())

app.use(route)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(err)
    res.status(500).json({error: "Internal server error"})
})