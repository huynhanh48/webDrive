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
const express_1 = __importDefault(require("express"));
const courseController_1 = __importDefault(require("../controllers/courseController"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const slug_1 = __importDefault(require("slug"));
const prisma_client_1 = __importDefault(require("../prisma-client"));
const storage = multer_1.default.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path_1.default.join(__dirname, "..", "public", "uploads"));
    },
    filename: function (req, file, cb) {
        const ext = path_1.default.extname(file.originalname);
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});
function fileFilter(req, file, cb) {
    console.log(path_1.default.join(__dirname, "..", "public", "uploads"));
    const fileTypes = /jpeg|png|jpg/;
    const extname = fileTypes.test(path_1.default.extname(file.originalname).toLocaleLowerCase());
    if (extname) {
        cb(null, true);
    }
    else {
        cb(null, false);
    }
}
const upload = (0, multer_1.default)({
    storage: storage, limits: {
        fileSize: 1000000,
    }, fileFilter: fileFilter
});
const router = express_1.default.Router();
router.get('/', courseController_1.default.index);
router.get('/create', courseController_1.default.create);
router.post('/create/profile', upload.single('avatar'), function (req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        if (req.file && req.body && req.session.user) {
            const course = {
                UserId: req.session.user.id,
                tittle: req.body.tittle,
                slug: (0, slug_1.default)(req.body.tittle),
                price: Number(req.body.price),
                description: req.body.description,
                hrefImg: req.file.path.split("/public")[1],
                updatedAt: new Date()
            };
            const coursePrisma = yield prisma_client_1.default.course.create({
                data: course
            });
            console.log(coursePrisma);
            return res.redirect("/course");
        }
        return res.status(500).json({
            status: "error"
        });
        // req.file is the `avatar` file
        // req.body will hold the text fields, if there were any
    });
});
exports.default = router;
//# sourceMappingURL=course.router.js.map