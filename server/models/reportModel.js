import mongoose from "mongoose";
const {Schema} = mongoose;


const reportSchema = new Schema({
    reportedBy:{
        userid:{
            type:String,
            required:true
        },
        name:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true
        },
        profile:{
            type:String,
            required:true
        },
    },
    message:{
        type:String,
        required:true
    },
    reportedOn:{
        doctorid:{
            type:String,
            requqired:true
        },
        doctorname:{
            type:String,
            requqired:true
        },
        doctoremail:{
            type:String,
            requqired:true
        },
        doctorprofile:{
            type:String,
            requqired:true
        },
    },
    reported:{
        type:Boolean,
        default:false,
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
});

const Report = mongoose.model("Report", reportSchema);
export default Report