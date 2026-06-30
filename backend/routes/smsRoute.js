import express from "express";
import { sendSms } from "../controller/smsController.js";

const router = express.Router();

router.post('/send-sms', sendSms);

export default router;