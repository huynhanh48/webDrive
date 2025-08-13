import { Request, Response, NextFunction } from 'express';
import prisma from '../prisma-client';

class homeController {
    // home/
    async index(req: Request, res: Response) {
        // Gửi phản hồi về client
        const user = req.session.user;
        console.log("notification : ", req.session.notification)
        console.log("userId  : ", user)
        return res.render("home")
    }

}
export default new homeController;
