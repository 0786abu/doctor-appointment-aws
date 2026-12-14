import { app_stat, Category, UserState } from "../models/Extra.js";

export const CreateCategory = async(req,res)=>{
    try {
        const {name, image} = req.body;
        const createdBy = {
            userid:req.user._id,
            name:req.user.name,
            email:req.user.email,
            profile:req.user.profile
        }
        if(!name || !image){
            return res.status(400).json({
                success:false,
                message:"Please fill all required fields"
            })
        }
        const category = await Category.create({name,image,createdBy});
        res.status(200).json({
            success:true,
            message:"Category Created Successfully",
            category
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}

export const getAllCategories = async(req,res)=>{
    try {
        const categories = await Category.find();
        res.status(200).json({
            success:true,
            message:"Category fetches Successfully",
            categories
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const getByIdCategory = async(req,res)=>{
    try {
        const category = await Category.findById(req.params.id);
        res.status(200).json({
            success:true,
            message:"Category fetch+ Successfully",
            category
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const UpdateCategory = async(req,res)=>{
    try {
        const {name,numOfDoctors,image} = req.body;
        const {id} = req.params;

        const category = await Category.findByIdAndUpdate(id,{name,numOfDoctors,image},{new:true});
        res.status(200).json({
            success:true,
            message:"Category update Successfully",
            category
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const DeleteCategory = async(req,res)=>{
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({
                success:false,
                message:"id requires"
            })
        }
        const category = await Category.findByIdAndDelete(id);
        res.status(200).json({
            success:true,
            message:"Category delete Successfully",
            category
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}



// user stats
export const CreateuserState = async(req,res)=>{
    try {
        const {numOfUsers,month} = req.body;
        const createdBy = {
            userid:req.user._id,
            name:req.user.name,
            email:req.user.email,
            profile:req.user.profile
        }
        if(!numOfUsers || !month){
            return res.status(400).json({
                success:false,
                message:"Please fill all required fields"
            })
        }
        const state = await UserState.create({month,numOfUsers,createdBy});
        res.status(200).json({
            success:true,
            message:"state Created Successfully",
            state
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const GetAllUSerStates = async(req,res)=>{
    try {
        const stats = await UserState.find();
        res.status(200).json({
            success:true,
            message:"Stats fetch Successfully",
            stats
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const GetByIdUserStat = async(req,res)=>{
    try {
        const state = await UserState.findById(req.params.id);
        res.status(200).json({
            success:true,
            message:"state fetch Successfully",
            state
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const UpdateUserState = async(req,res)=>{
    try {
        const {numOfUsers,month} = req.body;
        const {id} = req.params;

        const state = await UserState.findByIdAndUpdate(id,{numOfUsers,month},{new:true});
        res.status(200).json({
            success:true,
            message:"state update Successfully",
            state
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const DeleteUserStat = async(req,res)=>{
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({
                success:false,
                message:"id requires"
            })
        }
        const state = await UserState.findByIdAndDelete(id);
        res.status(200).json({
            success:true,
            message:"state delete Successfully",
            state
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
// user stats

// Appointment stats
export const CreateAppointmentState = async(req,res)=>{
    try {
        const {numOfApp,month} = req.body;
        const createdBy = {
            userid:req.user._id,
            name:req.user.name,
            email:req.user.email,
            profile:req.user.profile
        }
        if(!numOfApp || !month){
            return res.status(400).json({
                success:false,
                message:"Please fill all required fields"
            })
        }
        const state = await app_stat.create({month,numOfApp,createdBy});
        res.status(200).json({
            success:true,
            message:"Appointment state Created Successfully",
            state
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const GetAllAppointmentStates = async(req,res)=>{
    try {
        const stats = await app_stat.find();
        res.status(200).json({
            success:true,
            message:"Stats fetch Successfully",
            stats
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const GetByIdAppointmentStat = async(req,res)=>{
    try {
        const state = await app_stat.findById(req.params.id);
        res.status(200).json({
            success:true,
            message:"state fetch Successfully",
            state
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const UpdateAppointmentState = async(req,res)=>{
    try {
        const {numOfApp,month} = req.body;
        const {id} = req.params;

        const state = await UserState.findByIdAndUpdate(id,{numOfApp,month},{new:true});
        res.status(200).json({
            success:true,
            message:"state update Successfully",
            state
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
export const DeleteAppointmentStat = async(req,res)=>{
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({
                success:false,
                message:"id requires"
            })
        }
        const state = await app_stat.findByIdAndDelete(id);
        res.status(200).json({
            success:true,
            message:"state delete Successfully",
            state
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}
// Appointment stats