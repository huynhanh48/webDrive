import { Request, Response, NextFunction } from 'express';
import prisma from '../prisma-client';
import { Contact } from '@prisma/client';

class contactController {
    // home/
    async send(req: Request, res: Response) {
        // Gửi phản hồi về client
        if (req.body) {
            try {

                await prisma.contact.create({
                    data: {
                        email: req.body.email,
                        phone: req.body.phone,
                        information: req.body.information,
                        updatedAt: new Date()
                    }
                })
                return res.status(200).redirect("/home")
            } catch (error) {
                return res.status(400).redirect("/home")
            }
        }

        return res.status(400).redirect("/home")
    }

}
export default new contactController;
