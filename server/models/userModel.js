import mongoose from "mongoose";
import validator from "validator"


const {Schema} = mongoose;

const userSchema = new Schema({
    name:{
        type:String,
        minlength:[6,"enter name with min charatcer 6"],
        maxlength:[20,"enter name with max charatcer 20"],
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true,
        validate:[validator.isEmail,"please enter valid email"]
    },
    password:{
        type:String,
        requred:true
    },
    profile:{
        type:String
    },
    date:{
        type:Date,
        default:Date.now
    },
    dateOfBirth:{
        type:Date
    },
    phone:{
        type:Number
    },
    address:{
        type:String
    },
    otpExpire:{
        type:Date
    },
    otpCode:{
        type:Number
    },
    role:{
        type:String,
        default:"user"
    },
    isVerified:{
        type:Boolean,
        default:false
    }
})

const User = mongoose.model("User",userSchema)

export default User;