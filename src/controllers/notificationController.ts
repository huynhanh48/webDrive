import { Request, Response, NextFunction } from 'express';
import prisma from '../prisma-client';
import { pagingation } from '../utilities/pagingation';

class notificationController {
    // home/
    async index(req: Request, res: Response) {
        // Gửi phản hồi về client
        const currentPage = req.query.page || 1;
        const data = {
            currentPage,
            payload: null,
            pagingation: null
        }
        const users = await prisma.user.findMany({
            where: {
                role: "member"
            },
            select: {
                id: true,
                username: true,
                email: true,
            }
        })
        data.payload = users;
        data.pagingation = pagingation(users, Number(currentPage));
        return res.render("notification", {
            data
        })
    }
    async showMessage(req: Request, res: Response) {
        // Gửi phản hồi về client
        const idNotification = req.query?.notification;
        const getUserId = req.session.user.id
        console.log("data =---------", idNotification, getUserId)
        if (idNotification && getUserId) {
            try {
                const article = await prisma.notificationOnUser.update({
                    where: {
                        notificationId_userId: {  // composite key object
                            notificationId: Number(idNotification),
                            userId: Number(getUserId)
                        }
                    },
                    data: {
                        isSeen: true
                    }
                })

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

                const notificationDetail = await prisma.notificationOnUser.findUnique({
                    where: {
                        notificationId_userId: {
                            notificationId: Number(idNotification),
                            userId: Number(getUserId)
                        }
                    },
                    include: {
                        notification: {
                            select: {
                                Sender: true,
                                tittle: true,
                                information: true
                            }
                        },
                    }
                });
                const emailPerson = await prisma.user.findFirst({
                    where: {
                        id: Number(notificationDetail.notification.Sender)
                    }
                })
                const dataCompress = { ...notificationDetail, email: emailPerson.email }
                console.log(dataCompress)
                return res.status(200).render("showmessage", { data: dataCompress })
            } catch (error) {
                res.status(400).json({ error })
            }

        }
        return res.redirect("/home")
    }
    sendMessage(req: Request, res: Response) {
        const userIds = req.body.userIds
        console.log(userIds)
        if (userIds) {
            return res.render("sendmessage", { userIds })
        }
        return res.redirect("/notification")
    }
    async all(req: Request, res: Response) {

        const currentPage = req.query.page || 1;
        const data = {
            currentPage,
            payload: null,
            pagingation: null
        }
        try {
            const getUserId = req.session.user.id
            const notificationDetail = await prisma.notificationOnUser.findMany({
                where: {
                    userId: getUserId
                },
                include: {
                    notification: {
                        select: {
                            Sender: true,
                            tittle: true,
                            information: true,
                        }

                    },
                    user: {
                        select: {
                            email: true
                        }
                    }
                },
                orderBy: {
                    assignedAt: 'desc'
                }
            });
            data.payload = notificationDetail;
            data.pagingation = pagingation(notificationDetail, Number(currentPage));
            res.render("notificationlist", { data })
        } catch (error) {
            return res.status(400).send({ error })
        }
    }
    async sendMessageSuccess(req: Request, res: Response) {
        const userIds = req.body.userIds
        const Sender = String(req.session.user.id)
        console.log("da gui trong nay", userIds, req.body)
        try {
            const newNotification = await prisma.notification.create({
                data: {
                    tittle: req.body.tittle,
                    information: req.body.content,
                    Sender: String(Sender),
                },
            });

            await prisma.notificationOnUser.createMany({
                data: userIds.map(userId => ({
                    notificationId: newNotification.id,
                    userId: Number(userId),
                    assignedBy: String(Sender),
                })),
            });

            return res.redirect("/notification")
        } catch (error) {
            console.log(error)
            return res.redirect("/notification")
        }

    }

}
export default new notificationController;
