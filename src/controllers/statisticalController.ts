import { Request, Response, NextFunction } from 'express';
import prisma from '../prisma-client';
import { pagingation } from '../utilities/pagingation';

class statisticalController {
    // home/
    async index(req: Request, res: Response) {

        const query = req.query.types || undefined
        let data = {
            types: query || "default",
            payload: null,
            currentPage: req.query.page || 1,
            pagingation: null
        }
        switch (query) {
            case "bill": {
                const payload = await prisma.bill.findMany({
                    where: {
                        isPay: true,
                    },
                    select: {
                        id: true,
                        UserId: true,
                        isPay: true,
                        total: true,
                        hotell: true,
                        updatedAt: true,
                        Author: {
                            select: {
                                email: true
                            }
                        }
                    },
                    orderBy: {
                        updatedAt: "desc"
                    }
                })
                data.payload = payload
                break
            }
            case "contact": {
                const payload = await prisma.contact.findMany({
                    select: {
                        id: true,
                        email: true,
                        phone: true,
                        information: true,
                        updatedAt: true,
                    },
                    orderBy: {
                        updatedAt: "desc"
                    }
                })
                data.payload = payload;
                break
            }
            default: {
                const payload = await prisma.bill.findMany({
                    select: {
                        id: true,
                        UserId: true,
                        isPay: true,
                        total: true,
                        hotell: true,
                        updatedAt: true,
                        Author: {
                            select: {
                                email: true
                            }
                        }
                    },
                    orderBy: {
                        updatedAt: "desc"
                    }
                })
                data.payload = payload
            }
        }
        const dataConvert = pagingation(data.payload, Number(data.currentPage), 20)
        data.pagingation = dataConvert
        console.log("data : ", data.pagingation)
        console.log("current Page  : ", data.currentPage)
        if (!data.payload.length) {
            return res.redirect("/statistical")

        }
        return res.render("statistical", { data })

    }

}
export default new statisticalController;
