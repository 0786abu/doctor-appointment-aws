import express from "express";
import { isAuthenticatedUser } from "../utils/Authentication.js";
import { MakePaymentStrinp, STRIPE_API_KEY } from "../controller/paymentController.js";

const PaymentRouter = express.Router();

PaymentRouter.route("/stripe/:id").post(MakePaymentStrinp)
PaymentRouter.route("/api-key").get(STRIPE_API_KEY)

export default PaymentRouter;