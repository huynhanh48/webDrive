"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cartController_1 = __importDefault(require("../controllers/cartController"));
const router = express_1.default.Router();
router.post('/add', cartController_1.default.addCart);
router.get('/store', cartController_1.default.storeCart);
router.post('/store/delete', cartController_1.default.deleteCart);
exports.default = router;
//# sourceMappingURL=cart.router.js.map