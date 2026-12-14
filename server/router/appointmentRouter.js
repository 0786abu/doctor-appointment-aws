import express from "express";
import { AdminDeleteAppointment, AllAppointments, DoctorAppointments, DoctorCancelAppointment, DoctorDeleteAppointment, DoctorToggleComepetedAppointment, makeAppointment, PatientAppointments, PatientCancelAppointment, PatientDeleteAppointment } from "../controller/appointmentController.js";
import { isAuthenticatedDoctor, isAuthenticatedUser, isAuthorized } from "../utils/Authentication.js";
const AppointmentRouter = express.Router();

AppointmentRouter.route("/create/:id").post(isAuthenticatedUser, makeAppointment)
AppointmentRouter.route("/all-appointments").get(isAuthenticatedUser,isAuthorized("admin"), AllAppointments)
AppointmentRouter.route("/doctor-appointments").get(isAuthenticatedDoctor, DoctorAppointments)
AppointmentRouter.route("/patient-appointments").get(isAuthenticatedUser, PatientAppointments)
AppointmentRouter.route("/patient-cancel/:id").get(isAuthenticatedUser, PatientCancelAppointment)
AppointmentRouter.route("/doctor-cancel/:id").get(isAuthenticatedDoctor, DoctorCancelAppointment)
AppointmentRouter.route("/doctor-completed/:id").get(isAuthenticatedDoctor, DoctorToggleComepetedAppointment)
AppointmentRouter.route("/patient-delete/:id").delete(isAuthenticatedUser, PatientDeleteAppointment)
AppointmentRouter.route("/doctor-delete/:id").delete(isAuthenticatedDoctor, DoctorDeleteAppointment)
AppointmentRouter.route("/admin-delete/:id").delete(isAuthenticatedUser,isAuthorized("admin"), AdminDeleteAppointment)



export default AppointmentRouter;