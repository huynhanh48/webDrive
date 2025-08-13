import express from "express";
import contactController from "../controllers/contactController";
const router = express.Router();
router.post('/information', contactController.send);


export default router