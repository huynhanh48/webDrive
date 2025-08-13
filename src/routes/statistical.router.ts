import express from "express";
import statisticalController from "../controllers/statisticalController";
const router = express.Router();
router.get('/', statisticalController.index);


export default router