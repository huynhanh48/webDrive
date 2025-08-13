import { Request, Response, NextFunction } from 'express';
import prisma from '../prisma-client';

class courseController {
    // home/
    async index(req: Request, res: Response) {
        // Gửi phản hồi về client
        const Courses = await prisma.course.findMany({})
        res.render("course", { Courses })
    }
    create(req: Request, res: Response) {
        // Gửi phản hồi về client
        res.render("courseCreate")
    }
    async register(req: Request, res: Response) {
        // Gửi phản hồi về client
        const userId = Number(req.session.user.id)
        const Courses = await prisma.user.findFirst({
            where: {
                id: userId
            },
            include: {
                Course: true
            }
        })
        res.render("courseRegister", { Courses: Courses.Course })
    }

}
export default new courseController;
