import mongoose from "mongoose";

const WorkDaySchema = new mongoose.Schema({
    day: { type: String, required: true },
    // startfrom: { type: String, required: true},
    // endto: { type: String, required: true},
    workingHours:[],
    open: { type: Boolean, default: true }
});

const doctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    role:{ type: String, default:"doctor"},
    type:{type: String, required: true},
    profile: { type: String,required:true },
    speciality: { type: String,required:true },
    degree: { type: String,required:true },
    featured: { type: Boolean,default:false },
    experience: { type: Number,required:true },
    isLaunched:{type:Boolean,default:false},
    about: { type: String,required:true },
    available: { type: Boolean, default: true },
    otpCode:{type:Number},
    expire:{type:Date},
    isVerified:{type:Boolean,default:false},
    fees: { type: Number, default: 0 },
    city: { type: String,required:true },
    address: { type: String,required:true },
    workDay: [WorkDaySchema],
    earned: { type: Number, default: 0 },
    resume:{type:String,required:true},
    TotalAppointments: { type: Number, default: 0 },
    completedApp: { type: Number, default: 0 },
    canceledApp: { type: Number, default: 0 },
    rating: { type: Number, default:0},
    numOfReviews:{ type: Number, default:0},
    reviews:[
        {
            userid:String,
            name:String,
            email:String,
            profile:String,
            rating:Number,
            date:{
                type:Date,
                default:Date.now
            },
            comment:String
        }
    ]
}, { timestamps: true });

const Doctor = mongoose.model('Doctor', doctorSchema);

export default Doctor;