import express from "express";
import { adminDeleteUserAccount, AdminUpdateuser, AllPatients, ChangePassword, forgotPassword, Login, Logout, Register, ResendEmail, Reset_Password, UpdateProfile, UserProfile, VerifyOtp } from "../controller/userController.js";
import { isAuthenticatedUser, isAuthorized } from "../utils/Authentication.js";

const UserRouter = express.Router();

UserRouter.route("/register").post(Register)
UserRouter.route("/verify").post(VerifyOtp)
UserRouter.route("/resendotp").post(ResendEmail)
UserRouter.route("/logout").get(Logout)
UserRouter.route("/login").post(Login)
UserRouter.route("/userProfile").get(isAuthenticatedUser, UserProfile)
UserRouter.route("/updateProfile").put(isAuthenticatedUser, UpdateProfile)
UserRouter.route("/changePassword").put(isAuthenticatedUser, ChangePassword)
UserRouter.route("/allpatients").get(isAuthenticatedUser,isAuthorized("admin"), AllPatients)
UserRouter.route("/admin-delete/:id").delete(isAuthenticatedUser,isAuthorized("admin"), adminDeleteUserAccount)
UserRouter.route("/admin-update/:id").put(isAuthenticatedUser,isAuthorized("admin"), AdminUpdateuser)
UserRouter.route("/forgot-password").post(forgotPassword);
UserRouter.route("/reset-password/:token").put(Reset_Password);

export default UserRouter;