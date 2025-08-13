import { Request, Response } from 'express';
import jwt, { JwtPayload } from "jsonwebtoken"
import { hash_password, verified_password } from '../modules/hashPassword';
import { config } from "dotenv"
import User from '../types/user';
import prisma from '../prisma-client';
import { Prisma } from '@prisma/client';
import { SendEmail } from '../services/email';
import { replaceTemplate, replaceTemplateReset } from '../services/templates';
import { UID } from '../app';
import { error } from 'console';
import { equal } from 'assert';


config()

class AuthenticationController {
    // home/
    register(req: Request, res: Response) {
        // Gửi phản hồi về client
        res.render("register", { layout: false });
    }
    login(req: Request, res: Response) {
        // Gửi phản hồi về client
        res.render("login", { layout: false });
    }
    logout(req: Request, res: Response) {
        // Gửi phản hồi về client
        req.session.destroy(() => {
            return res.redirect("/home");
        })

    }
    async handlelogin(req: Request, res: Response) {
        const { email, password } = req.body;
        const user = await prisma.user.findFirst(
            {
                where: {
                    email: { equals: email }
                }
            }
        )
        const hashPassword = user.password;
        const checkPassword = await verified_password(password, hashPassword);
        if (user && checkPassword && user.isVerification) {
            const uid: UID = {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
            req.session.user = uid
            res.redirect("/home")
        }
        else {
            console.log("sai password");
            res.render("login", {
                layout: false,
                error: "email invalid !"
            })
        }


    }
    verify(req: Request, res: Response) {
        res.render("verifyemail", { layout: false })
    }
    async handleverification(req: Request, res: Response) {
        const token = req.query?.token as string;
        const JWT_SECRET = process.env.JWT_SECRET as string;

        if (token) {
            try {
                const decoded = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload;

                await prisma.user.update({
                    where: { email: decoded.email },
                    data: {
                        isVerification: true,
                        token: "",
                    },
                });

                return res.render("verifysuccess", { layout: false });
            } catch (error) {
                console.error("Token không hợp lệ hoặc đã hết hạn:", error);
                return res.status(400).send("Token không hợp lệ hoặc đã hết hạn");
            }
        } else {
            return res.status(400).send("Không có token được cung cấp");
        }
    }

    async reset(req: Request, res: Response) {
        res.status(200).render("resetpassword", { layout: false })
    }
    async handlepassword(req: Request, res: Response) {
        const { token, password } = req.body;
        const JWT_SECRET = process.env.JWT_SECRET as string;
        if (token) {
            const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
            try {
                const passwordHash = await hash_password(password);
                await prisma.user.update({
                    where: {
                        email: decoded.email
                    }, data: {
                        password: passwordHash,
                        token: ""
                    }
                })
                return res.redirect("/authentication/login")
            } catch (error) {
                return res.status(400).json(error)
            }

        }
        res.status(200).redirect("/authentication/login")
    }
    async handleverificationpassword(req: Request, res: Response) {
        const { token } = req.query;
        console.log(token)
        if (typeof token === "string" && token.trim() !== "") {
            return res.status(200).render("password", { layout: false, token })
        }
        return  res.status(200).send("token khong hop le")
    }
    async resetpassword(req: Request, res: Response) {
        const JWT_SECRET = process.env.JWT_SECRET as string;
        if (req.body) {
            const { email } = req.body;
            const token = jwt.sign({ email }, JWT_SECRET, {
                expiresIn: '10h'
            });
            const value = await prisma.user.findFirst({
                where: { email: { equals: email } },
                select: { email: true }
            });
            if (value) {
                const mes = await prisma.user.update(
                    {
                        where: {
                            email: value.email
                        },
                        data: {
                            token: token
                        }
                    }
                );
                let verificationLink = process.env.resetpassword + mes.token;
                const html = await replaceTemplateReset(mes.username, verificationLink);
                await SendEmail(mes.email, "Reset Password", html);
                return res.status(200).redirect('/authentication/verify');
            }
        }
        res.status(200).render("resetpassword", { layout: false })
    }

    async handleRegister(req: Request, res: Response) {
        // Gửi phản hồi về client
        if (req.body) {
            const { fullname, email, password } = req.body;
            const hashPassword = await hash_password(password);
            const payload = {
                email: email,
            }

            const JWT_SECRET = process.env.JWT_SECRET as string;

            const token = jwt.sign(payload, JWT_SECRET, {
                expiresIn: '10h'
            });
            const account: User = {
                username: fullname,
                email,
                password: hashPassword,
                token: token,
            }

            const value = await prisma.user.findFirst({
                where: { email: { equals: email } },
                select: { email: true }
            });

            if (value) {
                return res.render('register', {
                    layout: false,
                    error: "Email already exists!"
                });
            }

            const mes = await prisma.user.create({ data: { ...account, updatedAt: new Date() } });
            let verificationLink = process.env.verification + mes.token
            const html = await replaceTemplate(mes.username, verificationLink);
            await SendEmail(mes.email, "Verification Email", html);
            return res.status(200).redirect('/authentication/verify');
        }

    }
}
export default new AuthenticationController;
