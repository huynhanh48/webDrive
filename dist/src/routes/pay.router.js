"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const payController_1 = __importDefault(require("../controllers/payController"));
const router = express_1.default.Router();
router.get('/', payController_1.default.index);
router.post('/update', payController_1.default.handlePay);
exports.default = router;
//# sourceMappingURL=pay.router.js.map