"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class NewsController {
    index(req, res) {
        // Gửi phản hồi về client
        res.render("home");
    }
}
exports.default = new NewsController;
//# sourceMappingURL=newsController.js.map