import { prisma } from "../../database/prisma.js"

export class ShortenerRepository {
    async save(code: string, url: any) {
        return await prisma.url.create({
            data: {
                code,
                ...url
            }
        })
    }
    async exist(code: string) {
        return await prisma.url.findUnique({
            where: {code}
        })
    }
    async redirect(code:string) {
        const url = await prisma.url.findUnique({
            where: {code}
        })
        if(!url) {
            throw new Error("url is not found")
        }

        const newUrl = {
            code: url.code,
            originalUrl: url.originalUrl,
            acess_count: url.acess_count + 1
        }

        await prisma.url.update({
            where: {code},
            data: {
                ...newUrl
            }
        })

        console.log(newUrl)

        return url.originalUrl
    }
    async increment(code: string) {
        const url = await prisma.url.findUnique({
            where: {code}
        })

        if(!url) {
            throw new Error("url is not found")
        }

        const newUrl = {
            code: url.code,
            originalUrl: url.originalUrl,
            acess_count: url.acess_count + 1
        }

        return await prisma.url.update({
            where: {code},
            data: {
                ...newUrl
            }
        })
    }
}