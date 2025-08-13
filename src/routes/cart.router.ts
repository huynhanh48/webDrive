import express from "express";
import cartController from "../controllers/cartController";
const router = express.Router();
router.post('/add', cartController.addCart);
router.get('/store', cartController.storeCart);
router.post('/store/delete', cartController.deleteCart);


export default router