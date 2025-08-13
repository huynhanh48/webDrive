"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class payController {
    // home/
    index(req, res) {
        // Gửi phản hồi về client
        res.send("pay controller");
    }
    handlePay(req, res) {
        // Gửi phản hồi về client
        const { hotell, price, courses } = req.body;
        const query = new URLSearchParams();
        query.append("hotell", hotell);
        query.append("price", price);
        if (Array.isArray(courses)) {
            courses.forEach((courseId) => {
                query.append("courses", courseId);
            });
        }
        res.redirect(`/cart/store?${query.toString()}`);
    }
}
exports.default = new payController;
//# sourceMappingURL=payController.js.map