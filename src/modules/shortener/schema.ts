import z from "zod";

export const reqSchema = z.object({
    url: z.string()
})