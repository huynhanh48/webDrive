import express from "express";
import notificationController from "../controllers/notificationController";
const router = express.Router();
router.get('/', notificationController.index);
router.get('/message', notificationController.showMessage);
router.get('/all', notificationController.all);
router.post('/sendmessage', notificationController.sendMessage);
router.post('/sendmessagesuccess', notificationController.sendMessageSuccess);


export default router