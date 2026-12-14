import Appointment from "../models/appointmentModel.js";
import Doctor from "../models/doctorModel.js";
import Report from "../models/reportModel.js";
import nodemailer from "nodemailer"
import { BannedProfileTemplate, ProfileReactivatedTemplate } from "../templates/otpTemplate.js";

export const CreateReport = async(req,res)=>{
    try {
        const {message} = req.body;
        const doctor = await Doctor.findById(req.params.id);
        const appointment = await Appointment.findOne({"patientInfo.patientId":req.user._id,"doctorInfo.doctorId":doctor._id});
        if(!appointment){
            return res.status(400).json({
                success:false,
                message:"You haven't made an appointment so you can't report to the doctor."
            })
        }
        if(!message){
            return res.status(400).json({
                success:false,
                message:"Message field require"
            })
        }
        const reportedBy = {
            userid:req.user._id,
            name:req.user.name,
            email:req.user.email,
            profile:req.user.profile
        }
        const reportedOn = {
            doctorid:doctor._id,
            doctorname:doctor.name,
            doctoremail:doctor.email,
            doctorprofile:doctor.profile,
        }
        const report = await Report.create({message,reportedBy,reportedOn});
        return res.status(200).json({
            success:true,
            message:"Reported create successfull now my team check the doctor and when my team reported doctor then you reciece an email",
            report
        });
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        });
    }
}

export const Fetch_Reports = async(req,res)=>{
    try {
        const reports = await Report.find();
        return res.status(200).json({
            success:true,
            message:"reports fetched successfull",
            reports
        });
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        });
    }
}
export const Admin_Report_Unreport_Doctor = async(req,res)=>{
    try {
        const report = await Report.findById(req.params.id);
        if(!report){
            return res.status(400).json({
                success:false,
                message:"report not found"
            });
        }
        const doctor = await Doctor.findById(report.reportedOn.doctorid);
        doctor.isLaunched = !doctor.isLaunched
        await doctor.save();
        report.reported = !report.reported;
        await report.save();
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:process.env.EMAIL,
                pass:process.env.PASSWORD
            }
        })
        const mailOption = {
            from:process.env.EMAIL,
            to:doctor.email,
            subject:`${doctor.isLaunched===false ? `${doctor.name} your profile banned by Medicare`:`${doctor.name} your profile reActivated by Medicare`}`,
            html: doctor.isLaunched===false ? BannedProfileTemplate(doctor.name):ProfileReactivatedTemplate(doctor.name)
            
}
        await transporter.sendMail(mailOption)
        const transporter2 = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:process.env.EMAIL,
                pass:process.env.PASSWORD
            }
        })
        const mailOption2 = {
            from:process.env.EMAIL,
            to:report.reportedBy.email,
            subject:`Banned ${doctor.name} profile by Medicare`,
            html:"Your Request has successfully completed by Medicare team"
}
        await transporter2.sendMail(mailOption2)
        return res.status(200).json({
            success:true,
            message:`doctor ${doctor.isLaunched===true ? "Unreported":"Report"} Successfull`,
            report
        });
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        });
    }
}
export const Delete_Report = async(req,res)=>{
    try {
        const report = await Report.findByIdAndDelete(req.params.id);
        return res.status(200).json({
            success:true,
            message:"report deleted successfull",
            report
        });
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        });
    }
}