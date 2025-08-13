"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = sessionUser;
function sessionUser(req, res, next) {
    console.log("SESSION User : ", req.session.user);
    res.locals.user = req.session.user || null;
    next();
}
//# sourceMappingURL=user.middleware.js.map