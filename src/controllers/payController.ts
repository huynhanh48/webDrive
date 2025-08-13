import { Request, Response, NextFunction } from 'express';
import jwt from "jsonwebtoken"
import prisma from '../prisma-client';

class payController {
    // home/
    index(req: Request, res: Response) {
        // Gửi phản hồi về client

        res.send("pay controller")
    }
    async success(req: Request, res: Response) {
        // Gửi phản hồi về client
        const courses = req.body.courses;
        const userId = Number(req.session.user.id);
        const courseIds = courses.map(id => Number(id));
        console.log("step---0 : ", courses, String(req.body.token))
        try {
            await prisma.bill.update({
                where: {
                    sentToken: String(req.body.token)
                },
                data: {
                    isPay: true
                }
            })
            console.log("step---1")
            await prisma.course.updateMany({
                where: {
                    id: { in: courseIds } // danh sách id khóa học cần gán
                },
                data: {
                    UserId: userId // id user muốn gán
                }
            });
            console.log("step---2")
            await prisma.cartOnCourses.deleteMany({
                where: {
                    courseId: {
                        in: courseIds
                    }
                }
            })
            return res.status(200).render("success")
        } catch (error) {
            return res.status(400).send(error)
        }
    }

    async handlePay(req: Request, res: Response) {
        const token = jwt.sign({ userId: req.session.user.id, ...req.body }, "RadwKe4AOQ", {
            expiresIn: "5m"
        })
        try {
            const { hotell, price, courses } = req.body;
            const sentToken = req.session.user.id + Date.now().toString();
            await prisma.bill.create({
                data: {
                    hotell: hotell,
                    total: price,
                    token: token,
                    UserId: Number(req.session.user.id),
                    sentToken: sentToken,
                }
            });


            const query = new URLSearchParams();
            query.append("hotell", hotell);
            query.append("price", price);
            if (Array.isArray(courses)) {
                courses.forEach((courseId) => {
                    query.append("courses", courseId);
                });
            }
            query.append("token", sentToken)
            console.log("update bill (price,hotell,course)  ", price, hotell, courses)
            return res.redirect(`/cart/store?${query.toString()}`);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Lỗi tạo bill' });
        }


    }
    async getTransactions(req: Request, res: Response) {
        const response = await fetch('https://my.sepay.vn/userapi/transactions/list?account_number=107877010522&limit=20', {
            headers: {
                'Authorization': 'Bearer TYWOCORJMWNDGFBCR8WMKPXLF0J64YUUXQAOVZQGMQBEO93RNRCWT06JP2KPEKCV',
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();
        return res.status(200).json(data);
    }

}
export default new payController;
