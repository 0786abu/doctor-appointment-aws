import express from "express";
import { CreateAppointmentState, CreateCategory, CreateuserState, DeleteAppointmentStat, DeleteUserStat, GetAllAppointmentStates, getAllCategories, GetAllUSerStates, GetByIdAppointmentStat, getByIdCategory, GetByIdUserStat, UpdateAppointmentState, UpdateCategory, UpdateUserState } from "../controller/extraController.js";
import { isAuthenticatedUser, isAuthorized } from "../utils/Authentication.js";
import { CreateFinance, FinanceById } from "../controller/financeController.js";


const ExtraRouter = express.Router();

ExtraRouter.route("/create").post(isAuthenticatedUser,isAuthorized("admin"), CreateCategory)
ExtraRouter.route("/categories").get( getAllCategories)
ExtraRouter.route("/category/:id").get(isAuthenticatedUser,isAuthorized("admin"), getByIdCategory)
ExtraRouter.route("/update-category/:id").put(isAuthenticatedUser,isAuthorized("admin"), UpdateCategory)

ExtraRouter.route("/finance-create").post(CreateFinance)
ExtraRouter.route("/finance-get").get(FinanceById)


ExtraRouter.route("/userstat-create").post(isAuthenticatedUser,isAuthorized("admin"), CreateuserState)
ExtraRouter.route("/userstat-stats").get(isAuthenticatedUser,isAuthorized("admin"), GetAllUSerStates)
ExtraRouter.route("/userstat-stat/:id").get(isAuthenticatedUser,isAuthorized("admin"), GetByIdUserStat)
ExtraRouter.route("/userstat-update/:id").put(isAuthenticatedUser,isAuthorized("admin"), UpdateUserState)
ExtraRouter.route("/userstat-delete/:id").delete(isAuthenticatedUser,isAuthorized("admin"), DeleteUserStat)


ExtraRouter.route("/appstat-create").post(isAuthenticatedUser,isAuthorized("admin"), CreateAppointmentState)
ExtraRouter.route("/appstat-stats").get(isAuthenticatedUser,isAuthorized("admin"), GetAllAppointmentStates)
ExtraRouter.route("/appstat-stat/:id").get(isAuthenticatedUser,isAuthorized("admin"), GetByIdAppointmentStat)
ExtraRouter.route("/appstat-update/:id").put(isAuthenticatedUser,isAuthorized("admin"), UpdateAppointmentState)
ExtraRouter.route("/appstat-delete/:id").delete(isAuthenticatedUser,isAuthorized("admin"), DeleteAppointmentStat)


export default ExtraRouter;