import express from "express";
import courseController from "../controllers/courseController";
import multer from "multer";
import path from "path";
import { Course } from "../types/course";
import slug from "slug";
import prisma from "../prisma-client";



const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "..", "public", "uploads"))
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + ext)
    }
})
function fileFilter(req, file, cb) {
    console.log(path.join(__dirname, "..", "public", "uploads"))
    const fileTypes = /jpeg|png|jpg/
    const extname = fileTypes.test(path.extname(file.originalname).toLocaleLowerCase())
    if (extname) {
        cb(null, true)
    }
    else {
        cb(null, false)
    }

}
const upload = multer({
    storage: storage, limits: {
        fileSize: 1000000,
    }, fileFilter: fileFilter
})

const router = express.Router();
router.get('/', courseController.index);
router.get('/create', courseController.create);
router.get('/register', courseController.register);

router.post('/create/profile', upload.single('avatar'), async function (req, res, next) {


    if (req.file && req.body && req.session.user) {
        const course: Course = {
            UserId: req.session.user.id,
            tittle: req.body.tittle,
            slug: slug(req.body.tittle),
            price: Number(req.body.price),
            description: req.body.description,
            hrefImg: req.file.path.split("/public")[1],
            updatedAt: new Date()
        }
        console.log("bai hoc them", course)
        const coursePrisma = await prisma.course.create({
            data:
                course
        })

        return res.redirect("/course")
    }
    return res.status(500).json({
        status: "error"
    });
    // req.file is the `avatar` file
    // req.body will hold the text fields, if there were any
})


export default router