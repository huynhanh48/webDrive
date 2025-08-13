import express from "express";
import payController from "../controllers/payController";
const router = express.Router();
router.get('/', payController.index);
router.post('/update', payController.handlePay);
router.get('/transactions', payController.getTransactions);
router.post('/success', payController.success);


export default router