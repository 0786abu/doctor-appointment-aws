import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer"
import {ForgotPasswordTemplate, OTPVerification} from "../templates/otpTemplate.js";


export const Register = async(req,res)=>{
    try {
        const {name,email,password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                success: false,
                message: "Please enter all fields"
            })
        }
        const existUser = await User.findOne({email})
        if(existUser){
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            })
        }
        const otpCode = Math.floor(900000 + Math.random() * 100000)
        const otpExpire = Date.now() + 1.5 * 60 * 1000
        const hash = await bcrypt.hash(password,10)
        const user = await User.create({name,email,password:hash,otpCode,otpExpire})
        const token = jwt.sign({id:user._id}, process.env.SECRET_KEY, {expiresIn:"10d"})
        res.cookie("token",token,{
            expires: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', 
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: "/"
        })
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
            html: OTPVerification({name,otpCode})
        }
        await transporter.sendMail(mailOptions)
        res.status(201).json({
            success: true,
            message: "User registered successfully check your email",
            user
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}

export const VerifyOtp = async(req,res)=>{
    try {
        const {otpcode} = req.body;
        const user = await User.findOne({otpCode:otpcode});
        if(!user){
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            })
        }
        if(user.otpExpire < Date.now()){
            return res.status(400).json({
                success: false,
                message: "OTP expired"
            })
        }
        user.otpCode = undefined;
        user.otpExpire = undefined;
        user.isVerified = true
        await user.save();
        res.status(201).json({
            success: true,
            message: "User verified successfully",
            user
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}

export const ResendEmail = async (req,res)=>{
    try {
        const {email} = req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found"
            })
        }
        const otpCode = Math.floor(900000 + Math.random() * 100000)
        user.otpCode = otpCode
        user.otpExpire = Date.now() + 1.5 * 60 * 1000
        await user.save()
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD
            }
        })
        const name = user.name
        const mailOptions = {
            from: process.env.EMAIL,
            to: email,
            subject: "OTP Verification",
            html:OTPVerification({name,otpCode})
        }
        await transporter.sendMail(mailOptions)
        res.status(201).json({
            success: true,
            message: "OTP resent successfully"
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        })
    }
}

export const Logout = (req, res) => {
    try {
        res.clearCookie("token", { path: "/" });
        res.status(200).json({
            success: true,
            message: "User logged out successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password",
            });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid password",
            });
        }
        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
            expiresIn: "10d",
        });
        res.cookie("token", token, {
            expires: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', 
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: "/",
        });
        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            user,
        });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
}

export const UserProfile = async(req,res)=>{
    try {
        const user = await User.findById(req.user._id)
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "User profile fetched successfully",
            user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}


export const UpdateProfile = async(req,res)=>{
    try {
        const {name,dateOfBirth,phone,address,profile} = req.body;
        const user = await User.findByIdAndUpdate(req.user._id, {name,dateOfBirth,phone,address,profile}, {new: true})
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "User profile updated successfully",
            user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const ChangePassword = async(req,res)=>{
    try {
        const {newPassword,confirmPassword,oldPassword} = req.body;
        const user = await User.findById(req.user._id)
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        if(!oldPassword || !newPassword || !confirmPassword){
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            })
        }
        const isMatch = await bcrypt.compare(oldPassword, user.password)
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
        user.password = hash
        await user.save()
        res.status(200).json({
            success: true,
            message: "Password changed successfully",
            user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const DeleteAccount = async(req,res)=>{
    try {
        const user = await User.findByIdAndDelete(req.user._id)
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "User account deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const adminDeleteUserAccount = async(req,res)=>{
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({
                success: false,
                message: "Please provide user ID"
            })
        }
        const user = await User.findByIdAndDelete(id)
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD
            }
        })
        const mailOptions = {
            from: process.env.EMAIL,
            to: user.email,
            subject: "OTP Verification",
            text: `Your account delete due to some suspicious activity`
        }
        await transporter.sendMail(mailOptions)
        res.status(200).json({
            success:true,
            message: "User account deleted successfully",
            user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const AllPatients = async(req,res)=>{
    try {
        const { date } = req.query;
        const query = {};
    
        if (date) {
            const [year, month] = date.split("-").map(Number);
            const start = new Date(year, month - 1, 1);
            const end = new Date(year, month, 0, 23, 59, 59, 999);
            query.date = { $gte: start, $lte: end };
          }
    
        const users = await User.find(query);
        res.status(200).json({
            success:true,
            message: "Users find successfully",
            users
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const AdminUpdateuser = async(req,res)=>{
    try {
        const {role} = req.body;
        const user = await User.findByIdAndUpdate(req.params.id,{role},{new:true});
        res.status(200).json({
            success:true,
            message: "User update successfully",
            user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const forgotPassword = async(req,res)=>{
    try {
        const {email} = req.body;
        const user = await User.findOne({email});
        if(!user){
          return res.status(400).json({
                success:false,
                message: "email not found"
            }) 
        }
        const token = jwt.sign({id:user._id}, process.env.SECRET_KEY, {expiresIn:"5m"});
        const link = `${process.env.CLIENT_URL}/reset-password/${token}`
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:process.env.EMAIL,
                pass:process.env.PASSWORD
            }
        });
        const mailOption = {
            from:process.env.EMAIL,
            to:email,
            subject:"Forgot Password",
            html:ForgotPasswordTemplate(user.name,link)
        }
        await transporter.sendMail(mailOption)
        return res.status(200).json({
            success:true,
            message:"Request successfull check email for proceed "
        })
    } catch (error) {
        return res.status(400).json({
            success:false,
            message:error.message
        })
    }
}

export const Reset_Password = async(req,res)=>{
    try {
        const {password} = req.body;
        const {token} = req.params;
        if(!password){
            return res.status(400).json({
                success:false,
                message: "password field required"
            })
        }
        if(!token){
            return res.status(400).json({
                success:false,
                message: "token is missing"
            })
        }
        const decode = jwt.verify(token,process.env.SECRET_KEY);
        const user = await User.findById(decode.id);
        if(!user){
            return res.status(400).json({
                success:false,
                message: "user not found"
            }) 
        }

        const hashpassowrd = await bcrypt.hash(password,10);
        user.password = hashpassowrd;
        await user.save();
        return res.status(200).json({
            success:true,
            message:"Password reset successfull please login",
            user
        })
    } catch (error) {
        return res.status(400).json({
            success:false,
            message:error.message
        })
    }
}