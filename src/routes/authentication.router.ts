import express from "express";
import authenticationController from "../controllers/authenticationController";
const router = express.Router();
router.get('/register', authenticationController.register);
router.post('/register', authenticationController.handleRegister);
router.get('/register/verification', authenticationController.handleverification);
router.get('/login', authenticationController.login);
router.get('/logout', authenticationController.logout);
router.post('/login', authenticationController.handlelogin);
router.get('/verify', authenticationController.verify);
router.get('/reset', authenticationController.reset);
router.post('/resetpassword', authenticationController.resetpassword);
router.get('/password/verification', authenticationController.handleverificationpassword);
router.get('/resetpassword/verification', authenticationController.verify);
router.post('/handlepassword', authenticationController.handlepassword);


export default router