import express from "express";
import dotenv from "dotenv"
import Database from "./config/Database.js";
import UserRouter from "./router/userRouter.js";
dotenv.config()
import cors from "cors"
import DoctorRouter from "./router/doctorRouter.js";
import cookieParser from "cookie-parser";
import AppointmentRouter from "./router/appointmentRouter.js";
import PaymentRouter from "./router/paymentRouter.js";
import ExtraRouter from "./router/extraRouter.js";
import ContactRounter from "./router/contactRouter.js";
import ReportRouter from "./router/reportRouter.js";
const app = express();

const port = process.env.PORT || 3000

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Authorization"],
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

app.use("/user",UserRouter)
app.use("/doctor",DoctorRouter)
app.use("/appointment",AppointmentRouter)
app.use("/payment",PaymentRouter)
app.use("/extra",ExtraRouter)
app.use("/contact",ContactRounter)
app.use("/report",ReportRouter)
app.get("/",(req,res)=>{
    res.send("Api Working")
})


Database()

app.get("/",(req,res)=>{
    res.send("Api Working")
})
app.listen(port,()=>{
    console.log(`server running on port :${port}`)
})