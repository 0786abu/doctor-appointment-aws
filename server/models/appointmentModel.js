import mongoose from "mongoose";


const {Schema} = mongoose;

const appointmentSchema = new Schema({
    patientInfo:{
        patientId:{
            type:String
        },
        patientName:{
            type: String
        },
        profile:{
            type: String
        },
        patientEmail:{
            type: String
        },
        Message:{
            type: String
        }
    },
    doctorInfo:{
        doctorId:{
            type: String
        },
        doctorName:{
            type: String
        },
        profile:{
            type: String
        },
        doctorEmail:{
            type: String
        }
    },
    appointmentDate:{
        type: String,
        required: true
    },
    appointmentTime:{
        type: String,
        required: true
    },
    date:{
        type: String,
        required: true
    },
    paymentInfo:{
        type: Boolean,
        default:false
    },
    isCanceled:{
        type: Boolean,
        default: false
    },
    isCompleted:{
        type: Boolean,
        default: false
    },
    amount:{
        type: Number,
        required: true
    },
    createdAt:{
        type: Date,
        default: Date.now
    },
    deletedBy:{
        patient:{
            type:Boolean,
            default:false
        },
        doctor:{
            type:Boolean,
            default:false
        },
        admin:{
            type:Boolean,
            default:false
        }
    }
})

const Appointment = mongoose.model("Appointment", appointmentSchema)

export default Appointment;