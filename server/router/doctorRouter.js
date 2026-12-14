import express from "express";
import { addDoctor, AdminAddDoctor, AdminFetchDoctors, AdminLaunchedDoctor, AdminupdateDoctoreFeatured, deleteDoctor, DoctorChangeAvailability, DoctorChangePassword, doctorLogin, DoctorProfile, getDoctorProfile, getDoctors, GetDotcorDetail, getFeaturedDoctors, MakeDoctorReview, ResendEmailDoctor, updateDoctorProfile, VerifyOtpDoctor } from "../controller/doctorController.js";
import { isAuthenticatedDoctor, isAuthenticatedUser, isAuthorized } from "../utils/Authentication.js";


const DoctorRouter = express.Router();

DoctorRouter.route("/addDoctor").post(isAuthenticatedUser,isAuthorized("admin"), AdminAddDoctor)
DoctorRouter.route("/doctor-registered").post(addDoctor)
DoctorRouter.route("/verify").post(VerifyOtpDoctor)
DoctorRouter.route("/resend").post(ResendEmailDoctor)
DoctorRouter.route("/alldoctors").get(getDoctors)
DoctorRouter.route("/admin-alldoctors").get(isAuthenticatedUser,isAuthorized("admin"), AdminFetchDoctors)
DoctorRouter.route("/doctor/:id").get(GetDotcorDetail)
DoctorRouter.route("/doctor-profile").get(isAuthenticatedDoctor, DoctorProfile)
DoctorRouter.route("/featuredDoctor").get(getFeaturedDoctors)
DoctorRouter.route("/doctorLogin").post( doctorLogin)
DoctorRouter.route("/doctorProfile").get(isAuthenticatedDoctor,getDoctorProfile)
DoctorRouter.route("/doctorUpdateProfile/:id").put(isAuthenticatedDoctor,updateDoctorProfile)
DoctorRouter.route("/delete/:id").delete(isAuthenticatedDoctor,isAuthorized("admin"), deleteDoctor)
DoctorRouter.route("/changePassword").put(isAuthenticatedDoctor,DoctorChangePassword)
DoctorRouter.route("/create-review/:id").post(isAuthenticatedUser,isAuthorized("user"),MakeDoctorReview)
DoctorRouter.route("/change-available").get(isAuthenticatedDoctor,DoctorChangeAvailability)
DoctorRouter.route("/change-featured/:id").get(isAuthenticatedUser,isAuthorized("admin") ,AdminupdateDoctoreFeatured)
DoctorRouter.route("/doctor-launch/:id").get(isAuthenticatedUser,isAuthorized("admin") ,AdminLaunchedDoctor)



export default DoctorRouter;