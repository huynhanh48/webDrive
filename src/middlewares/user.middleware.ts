import { Request, Response, NextFunction } from 'express';
import prisma from '../prisma-client';

export default async function sessionUser(req: Request, res: Response, next: NextFunction) {
    if (req.session.user?.id) {
        const notifications = await prisma.notificationOnUser.findMany({
            where: {
                userId: Number(req.session.user.id),
            },
            include: {
                notification: true,
            },
            orderBy: {
                assignedAt: 'desc',
            },
            take: 3
        });
        req.session.notification = notifications.map(value => ({ ...value.notification, isSeen: value.isSeen }))
        res.locals.notification = req.session.notification || null;
    }
    res.locals.user = req.session.user || null;
    next();
}