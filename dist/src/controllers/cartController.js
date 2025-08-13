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
const prisma_client_1 = __importDefault(require("../prisma-client"));
class cartController {
    // home/
    addCart(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            // Gửi phản hồi về client
            const userId = Number((_a = req.session.user) === null || _a === void 0 ? void 0 : _a.id);
            const courseId = Number(req.body.courseId);
            let getCart = userId && (yield prisma_client_1.default.cart.findUnique({
                where: {
                    UserId: userId
                }
            }));
            if (!getCart) {
                getCart = yield prisma_client_1.default.cart.create({
                    data: {
                        updatedAt: new Date(),
                        UserId: userId,
                    }
                });
            }
            console.log("add (user,cart,course) ------------ : ", userId, getCart === null || getCart === void 0 ? void 0 : getCart.id, courseId, courseId);
            if (courseId && userId && getCart) {
                try {
                    yield prisma_client_1.default.cartOnCourses.create({
                        data: {
                            cartId: getCart.id,
                            courseId: courseId,
                            assignedAt: new Date()
                        }
                    });
                    return res.redirect("/cart/store");
                }
                catch (error) {
                    return res.redirect("/course");
                }
            }
            return res.redirect("/course");
        });
    }
    storeCart(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            // Gửi phản hồi về client
            const userId = Number((_a = req.session.user) === null || _a === void 0 ? void 0 : _a.id);
            if (userId) {
                const courseOfCart = yield prisma_client_1.default.cart.findFirst({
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
                });
                console.log(courseOfCart);
                courseOfCart.CartOnCourses.forEach((value) => {
                    console.log(value.course);
                });
                return res.status(200).render("cart", { data: courseOfCart.CartOnCourses });
            }
            return res.status(200).redirect("/home");
        });
    }
    deleteCart(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const userId = Number(req.session.user.id);
            const courseId = Number(req.body.id);
            if (userId && courseId) {
                const cart = yield prisma_client_1.default.cart.findFirst({
                    where: { UserId: userId },
                });
                if (!cart) {
                    return res.status(404).send("Cart not found");
                }
                yield prisma_client_1.default.cartOnCourses.deleteMany({
                    where: {
                        cartId: cart.id,
                        courseId: courseId
                    }
                });
                return res.redirect("/cart/store");
            }
            return res.status(400).send("Error when deleted course");
        });
    }
}
exports.default = new cartController;
//# sourceMappingURL=cartController.js.map