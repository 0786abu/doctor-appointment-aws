import Doctor from "../models/doctorModel.js";
import User from "../models/userModel.js";
import jwt from "jsonwebtoken"

export const isAuthenticatedUser = async(req,res,next)=>{
    try {
        const {token} = req.cookies;
        if(!token){
            return res.status(401).json({
                success: false,
                message: "Not authenticated, please login first"
            })
        }
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = await User.findById(decoded.id);
        next()
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Not authenticated, Internal server error"
        })
    }
}

export const isAuthenticatedDoctor = async(req,res,next)=>{
    try {
        const {token} = req.cookies;
        if(!token){
            return res.status(401).json({
                success: false,
                message: "Not authenticated, please login first"
            })
        }
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.doctor = await Doctor.findById(decoded.id);
        next()
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Not authenticated, Internal server error"
        })
    }
}

export const isAuthorized = (role)=>{
    return (req,res,next)=>{
        if(req.user.role !== role){
            res.status(403).json({
                success: false,
                message: `Access denied, ${req.user.role} not authorized to perform this action`
            })
        }
        next()
        
    }
}