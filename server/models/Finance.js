import mongoose from "mongoose";

const {Schema} = mongoose;


const financeschema = new Schema({
    totalEarned:{
        type:Number,
        default:0,
    },
    totalAppointments:{
        type:Number,
        default:0,
    },
    completedAppointments:{
        type:Number,
        default:0,
    },
    canceledAppointments:{
        type:Number,
        default:0,
    },
    numOfPatients:{
        type:Number,
        default:0,
    },
    numOfDoctors:{
        type:Number,
        default:0,
    },
    numOfFeaturedDoctors:{
        type:Number,
        default:0,
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
});
const Finance = mongoose.model("Finance",financeschema);

export default Finance