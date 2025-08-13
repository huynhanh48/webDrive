"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const hashPassword_1 = require("../modules/hashPassword");
const dotenv_1 = require("dotenv");
const prisma_client_1 = __importDefault(require("../prisma-client"));
const email_1 = require("../services/email");
const templates_1 = require("../services/templates");
(0, dotenv_1.config)();
class AuthenticationController {
    // home/
    register(req, res) {
        // Gửi phản hồi về client
        res.render("register", { layout: false });
    }
    login(req, res) {
        // Gửi phản hồi về client
        res.render("login", { layout: false });
    }
    logout(req, res) {
        // Gửi phản hồi về client
        req.session.destroy(() => {
            return res.redirect("/home");
        });
    }
    handlelogin(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { email, password } = req.body;
            const user = yield prisma_client_1.default.user.findFirst({
                where: {
                    email: { equals: email }
                }
            });
            const hashPassword = user.password;
            const checkPassword = yield (0, hashPassword_1.verified_password)(password, hashPassword);
            if (user && checkPassword && user.isVerification) {
                const uid = {
                    id: user.id,
                    username: user.username,
                    email: user.email
                };
                req.session.user = uid;
                res.redirect("/home");
            }
            else {
                console.log("sai password");
                res.render("login", {
                    layout: false,
                    error: "email invalid !"
                });
            }
        });
    }
    verify(req, res) {
        res.render("verifyemail", { layout: false });
    }
    handleverification(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const token = (_a = req.query) === null || _a === void 0 ? void 0 : _a.token;
            const JWT_SECRET = process.env.JWT_SECRET;
            if (token) {
                try {
                    const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
                    yield prisma_client_1.default.user.update({
                        where: { email: decoded.email },
                        data: {
                            isVerification: true,
                            token: "",
                        },
                    });
                    return res.render("verifysuccess", { layout: false });
                }
                catch (error) {
                    console.error("Token không hợp lệ hoặc đã hết hạn:", error);
                    return res.status(400).send("Token không hợp lệ hoặc đã hết hạn");
                }
            }
            else {
                return res.status(400).send("Không có token được cung cấp");
            }
        });
    }
    handleRegister(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            // Gửi phản hồi về client
            if (req.body) {
                const { fullname, email, password } = req.body;
                const hashPassword = yield (0, hashPassword_1.hash_password)(password);
                const payload = {
                    email: email,
                };
                const JWT_SECRET = process.env.JWT_SECRET;
                const token = jsonwebtoken_1.default.sign(payload, JWT_SECRET, {
                    expiresIn: '10h'
                });
                const account = {
                    username: fullname,
                    email,
                    password: hashPassword,
                    token: token,
                };
                const value = yield prisma_client_1.default.user.findFirst({
                    where: { email: { equals: email } },
                    select: { email: true }
                });
                if (value) {
                    return res.render('register', {
                        layout: false,
                        error: "Email already exists!"
                    });
                }
                const mes = yield prisma_client_1.default.user.create({ data: Object.assign(Object.assign({}, account), { updatedAt: new Date() }) });
                let verificationLink = process.env.verification + mes.token;
                const html = yield (0, templates_1.replaceTemplate)(mes.username, verificationLink);
                yield (0, email_1.SendEmail)(mes.email, "Verification Email", html);
                return res.status(200).redirect('/authentication/verify');
            }
        });
    }
}
exports.default = new AuthenticationController;
//# sourceMappingURL=authenticationController.js.map