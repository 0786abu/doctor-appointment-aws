import express from "express";
import { Admin_Report_Unreport_Doctor, CreateReport, Delete_Report, Fetch_Reports } from "../controller/reportController.js";
import { isAuthenticatedUser, isAuthorized } from "../utils/Authentication.js";

const ReportRouter = express.Router();

ReportRouter.route("/create/:id").post(isAuthenticatedUser, CreateReport)
ReportRouter.route("/reports").get(isAuthenticatedUser,isAuthorized("admin"), Fetch_Reports)
ReportRouter.route("/admin-report/:id").get(isAuthenticatedUser,isAuthorized("admin"), Admin_Report_Unreport_Doctor)
ReportRouter.route("/delete-report/:id").delete(isAuthenticatedUser,isAuthorized("admin"), Delete_Report)

export default ReportRouter;