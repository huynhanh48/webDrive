"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const home_router_1 = __importDefault(require("./home.router"));
const authentication_router_1 = __importDefault(require("./authentication.router"));
const course_router_1 = __importDefault(require("./course.router"));
const cart_router_1 = __importDefault(require("./cart.router"));
const pay_router_1 = __importDefault(require("./pay.router"));
function route(app) {
    app.use('/home', home_router_1.default);
    app.use('/authentication', authentication_router_1.default);
    app.use('/course', course_router_1.default);
    app.use('/cart', cart_router_1.default);
    app.use('/pay', pay_router_1.default);
}
exports.default = route;
//# sourceMappingURL=index.js.map