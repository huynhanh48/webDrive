"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class homeController {
    // home/
    index(req, res) {
        // Gửi phản hồi về client
        const user = req.session.user;
        console.log(user);
        res.render("home", { user });
    }
}
exports.default = new homeController;
//# sourceMappingURL=homeController.js.map