"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authenticationController_1 = __importDefault(require("../controllers/authenticationController"));
const router = express_1.default.Router();
router.get('/register', authenticationController_1.default.register);
router.post('/register', authenticationController_1.default.handleRegister);
router.get('/register/verification', authenticationController_1.default.handleverification);
router.get('/login', authenticationController_1.default.login);
router.get('/logout', authenticationController_1.default.logout);
router.post('/login', authenticationController_1.default.handlelogin);
router.get('/verify', authenticationController_1.default.verify);
exports.default = router;
//# sourceMappingURL=authentication.router.js.map