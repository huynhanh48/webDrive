import { log } from 'console';
import { Request, Response, NextFunction, response } from 'express';
import prisma from '../prisma-client';
import { connect } from 'http2';

class cartController {
    // home/
    async addCart(req: Request, res: Response) {
        // Gửi phản hồi về client
        const userId = Number(req.session.user?.id);
        const courseId = Number(req.body.courseId);


        let getCart = userId && await prisma.cart.findUnique({
            where: {
                UserId: userId
            }
        })

        if (!getCart) {
            getCart = await prisma.cart.create({
                data: {
                    updatedAt: new Date(),
                    UserId: userId,
                }
            })
        }

        console.log("add (user,cart,course) ------------ : ", userId, getCart?.id, courseId, courseId)
        if (courseId && userId && getCart) {
            try {
                await prisma.cartOnCourses.create({
                    data: {
                        cartId: getCart.id,
                        courseId: courseId,
                        assignedAt: new Date()
                    }
                });
                return res.redirect("/cart/store")
            } catch (error) {
                return res.redirect("/course")
            }


        }
        return res.redirect("/course")
    }
    async storeCart(req: Request, res: Response) {
        // Gửi phản hồi về client
        const { token, price } = req.query
        const userId = Number(req.session.user?.id);
        if (userId) {
            const courseOfCart = await prisma.cart.findFirst({
                where: {
                    UserId: userId
                },
                include: {
                    CartOnCourses: {
                        include: {
                            course: true
                        }
                    }
                }

            })
            console.log("test-----------", token, price)
            return res.status(200).render("cart", {
                data: courseOfCart.CartOnCourses,
                token,
                price
            })
        }
        return res.status(200).redirect("/home")


    }
    async deleteCart(req: Request, res: Response) {
        const userId = Number(req.session.user.id);
        const courseId = Number(req.body.id);
        if (userId && courseId) {
            const cart = await prisma.cart.findFirst({
                where: { UserId: userId },
            });
            if (!cart) {
                return res.status(404).send("Cart not found");
            }
            await prisma.cartOnCourses.deleteMany({
                where: {
                    cartId: cart.id,
                    courseId: courseId
                }
            });

            return res.redirect("/cart/store");
        }
        return res.status(400).send("Error when deleted course")
    }


}
export default new cartController;
