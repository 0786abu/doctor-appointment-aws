import jwt from "jsonwebtoken";
import Doctor from "../models/doctorModel.js";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer"
import { DoctorLaunched } from "../templates/otpTemplate.js";

export const addDoctor = async (req,res)=>{
    try {
        const {name,email,password,phone,resume,type,profile,speciality,degree,experience,about,fees,city,address,workDay} = req.body;
        if(!name || !email || !password || !phone || !type || !profile || !speciality || !degree || !experience || !about || !fees || !city || !address || !workDay || !resume){
        return res.status(400).json({
            success: false,
            message: "Please enter all fields"
        })
        }
        const existingDoctor = await Doctor.findOne({email})
        if(existingDoctor){
            return res.status(400).json({
                success: false,
                message: "Doctor already exists try another email address"
            })
        }
        const hash = await bcrypt.hash(password,10)
        const otpCode = Math.floor(100000 * Math.random() + 900000);
        const expire = new Date(Date.now() + 2 * 60 * 1000);
        const doctor = await Doctor.create({name,email,password:hash,phone,type,profile,speciality,degree,experience,about,fees,city,address,workDay,resume,otpCode,expire})
         const transporter = nodemailer.createTransport({
                    service: "gmail",
                    auth: {
                        user: process.env.EMAIL,
                        pass: process.env.PASSWORD
                    }
                })
                const mailOptions = {
                    from: process.env.EMAIL,
                    to: email,
                    subject: "OTP Verification",
                    text: `Your OTP code is ${otpCode}`
                }
                await transporter.sendMail(mailOptions)
        const token = jwt.sign({id:doctor._id}, process.env.SECRET_KEY, {expiresIn:"10d"});
        res.cookie("token",token,{
            expires: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', 
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: "/"
        })
        res.status(200).json({
            success: true,
            message: "Submit Sucessfull and Check your email",
            email:doctor.email
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const VerifyOtpDoctor = async(req,res)=>{
    try {
        const {otpcode} = req.body;
        const doctor = await Doctor.findOne({otpCode:otpcode});
        if(!doctor){
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            })
        }
        if(doctor.expire < Date.now()){
            return res.status(400).json({
                success: false,
                message: "OTP expired"
            })
        }
        doctor.otpCode = undefined;
        doctor.expire = undefined;
        doctor.isVerified = true
        await doctor.save();
        res.status(201).json({
            success: true,
            message: "Please wait some time my team check your Info then i email to you success or fail",
            doctor
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}

export const ResendEmailDoctor = async (req,res)=>{
    try {
        const {email} = req.body;
        const doctor = await Doctor.findOne({email})
        if(!doctor){
            return res.status(400).json({
                success: false,
                message: "doctor not found"
            })
        }
        const otpCode = Math.floor(900000 + Math.random() * 100000)
        doctor.otpCode = otpCode
        doctor.expire = Date.now() + 2 * 60 * 1000
        await doctor.save()
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD
            }
        })
        const mailOptions = {
            from: process.env.EMAIL,
            to: email,
            subject: "OTP Verification",
            text: `Your OTP code is ${otpCode}`
        }
        await transporter.sendMail(mailOptions)
        res.status(201).json({
            success: true,
            message: "OTP resend successfully"
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}
export const AdminAddDoctor = async (req,res)=>{
    try {
        const {name,email,password,phone,resume,type,profile,speciality,degree,experience,about,fees,city,address,workDay} = req.body;
        if(!name || !email || !password || !phone || !type || !profile || !speciality || !degree || !experience || !about || !fees || !city || !address || !workDay || !resume){
        return res.status(400).json({
            success: false,
            message: "Please enter all fields"
        })
        }
        const existingDoctor = await Doctor.findOne({email})
        if(existingDoctor){
            return res.status(400).json({
                success: false,
                message: "Doctor already exists try another email address"
            })
        }
        const hash = await bcrypt.hash(password,10)
        const doctor = await Doctor.create({name,email,password:hash,phone,resume,type,profile,speciality,degree,experience,about,fees,city,address,workDay})
        res.status(200).json({
            success: true,
            message: "Doctor added successfully",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getDoctors = async (req,res)=>{
    try {
        const {type,name} = req.query;
        const query = {isLaunched:true}
        if(type){
            query.type = type
        }
        if(name){
            query.name = {$regex: name, $options: 'i'}
        }
        const doctors = await Doctor.find(query).select("-password");
        res.status(200).json({
            success: true,
            message: "Doctors fetched successfully",
            count:doctors.length,
            doctors
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const AdminFetchDoctors = async (req,res)=>{
    try {
        const {type,name,isLaunched,featured} = req.query;
        const query = {}
        if(type){
            query.type = type
        }
        if(isLaunched){
            query.isLaunched = isLaunched
        }
        if(featured){
            query.featured = featured
        }
        if(name){
            query.name = {$regex: name, $options: 'i'}
        }
        const doctors = await Doctor.find(query);
        res.status(200).json({
            success: true,
            message: "Doctors fetched successfully",
            count:doctors.length,
            doctors
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const GetDotcorDetail = async (req,res)=>{
    try {
        const {id} = req.params;     
        const doctor = await Doctor.findById(id).select("-password");
        res.status(200).json({
            success: true,
            message: "Doctor fetched successfully",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const DoctorProfile = async (req,res)=>{
    try {   
        const doctor = await Doctor.findById(req.doctor._id).select("-password");
        res.status(200).json({
            success: true,
            message: "Doctor fetched successfully",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const getFeaturedDoctors = async (req,res)=>{
    try {
        const doctors = await Doctor.find({featured:true})
        res.status(200).json({
            success: true,
            message: "Featured Doctors fetched successfully",
            doctors
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const doctorLogin = async (req,res)=>{
    try {
        const {email,password} = req.body;
        if(!email ||!password){
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            })
        }
        const doctor = await Doctor.findOne({email})
        if(!doctor){
            return res.status(400).json({
                success: false,
                message: "Doctor not found"
            })
        }
        const isMatch = await bcrypt.compare(password,doctor.password)
        if(!isMatch){
            return res.status(400).json({
                success: false,
                message: "Invalid password"
            })
        }
        const token = jwt.sign({id:doctor._id}, process.env.SECRET_KEY, {expiresIn:"10d"});
        res.cookie("token",token,{
            expires: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', 
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: "/"
        })
        res.status(200).json({
            success: true,
            message: "Login successful",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getDoctorProfile = async (req,res)=>{
    try {
        const doctor = await Doctor.findById(req.doctor._id)
        if(!doctor){
            return res.status(400).json({
                success: false,
                message: "Doctor not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Doctor profile",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateDoctorProfile = async (req,res)=>{
    try {
        const {name,phone,type,email,profile,speciality,degree,experience,about,fees,city,address,workDay} = req.body;
        const doctor = await Doctor.findByIdAndUpdate(req.doctor._id,{name,phone,type,profile,speciality,degree,experience,about,fees,city,address,workDay}, {new: true})
        if(!doctor){
            return res.status(400).json({
                success: false,
                message: "Doctor not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Doctor profile updated successfully",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const deleteDoctor = async (req,res)=>{
    try {
        const {id} = req.params;
        const doctor = await Doctor.findByIdAndDelete(id)
        if(!doctor){
            return res.status(400).json({
                success: false,
                message: "Doctor not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Doctor deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const AdminupdateDoctoreFeatured = async(req,res)=>{
    try {
        const {id} = req.params
        const doctor = await Doctor.findById(id)
        if(!doctor){
            return res.status(400).json({
                success: false,
                message: "Doctor not found"
            })
        }
        doctor.featured = !doctor.featured
        await doctor.save()
        res.status(200).json({
            success: true,
            message: "Featured status updated successfully",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const DoctorChangePassword = async(req,res)=>{
    try {
        const {newPassword,confirmPassword,oldPassword} = req.body;
        const doctor = await Doctor.findById(req.doctor._id)
        if(!doctor){
            return res.status(404).json({
                success: false,
                message: "doctor not found"
            })
        }
        if(!oldPassword || !newPassword || !confirmPassword){
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            })
        }
        const isMatch = await bcrypt.compare(oldPassword, doctor.password)
        if(!isMatch){
            return res.status(400).json({
                success: false,
                message: "Old password is incorrect"
            })
        }
        if(newPassword!== confirmPassword){
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            })
        }
        const hash = await bcrypt.hash(newPassword,10)
        doctor.password = hash
        await doctor.save()
        res.status(200).json({
            success: true,
            message: "Password changed successfully",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const MakeDoctorReview = async(req,res)=>{
    try {
        const {rating,comment} = req.body;
        if(!rating || !comment) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            })
        }
        const doctor = await Doctor.findById(req.params.id)
        if(!doctor){
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            })
        }
        const review = {
            userid:req.user._id,
            name:req.user.name,
            email:req.user.email,
            profile:req.user.profile,
            rating,
            comment
        }
        const existingReview = doctor.reviews.find(item=>item.userid.toString() === req.user._id.toString())
        if(existingReview){
            existingReview.userid = req.user._id
            existingReview.name = req.user.name
            existingReview.email = req.user.email
            existingReview.profile = req.user.profile
            existingReview.rating = rating
            existingReview.comment = comment
        }else{
            doctor.reviews.push(review);
        }        
        const numofreview = doctor.reviews.length;
        const totalRating = doctor.reviews.reduce((acc, review)=>acc + review.rating, 0)
        doctor.rating = parseFloat(totalRating / numofreview).toFixed(1);
        doctor.numOfReviews = numofreview;
        await doctor.save()
        res.status(200).json({
            success: true,
            message: "Review added successfully",
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const DoctorChangeAvailability = async(req,res)=>{
    try {
        const doctor = await Doctor.findById(req.doctor._id);
        if(!doctor){
            return res.status(400).json({
                success:false,
                message:"Doctor not found"
            })
        }
        doctor.available = !doctor.available;
        await doctor.save();
        res.status(200).json({
            success:true,
            message:`Doctor made ${doctor.available===true ? "available" : "unavailable"}`,
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message: error.message
        })
    }
}
export const AdminLaunchedDoctor = async(req,res)=>{
    try {
        const doctor = await Doctor.findById(req.params.id);
        if(!doctor){
            return res.status(400).json({
                success:false,
                message:"Doctor not found"
            })
        }
        if(doctor.isLaunched===true){
            return res.status(400).json({
                success:false,
                message:"Doctor already launched"
            })
        }
        doctor.isLaunched = true;
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: process.env.EMAIL,
              pass: process.env.PASSWORD,
            },
          });
        const mailoption = {
            from:process.env.EMAIL,
            to:doctor.email,
            subject:doctor.isLaunched===true ? "You Become Doctor on medicare":"Account De-Activated by Medicare Platform",
            html:DoctorLaunched(doctor.name,doctor._id)
           
            
        }
        await transporter.sendMail(mailoption);
        await doctor.save();
        res.status(200).json({
            success:true,
            message:`Doctor Lanuched Successfull`,
            doctor
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message: error.message
        })
    }
}