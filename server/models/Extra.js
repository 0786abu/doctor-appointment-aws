import mongoose from "mongoose";

const {Schema} = mongoose;


const categortschema = new Schema({
    name:{
        type:String,
        required:true
    },
    numOfDoctors:{
        type:Number,
        default:1
    },
    image:{
        type:String,
        required:true
    },
    createdBy:{
        userid:{
            type:String
        },
        name:{
            type:String
        },
        email:{
            type:String
        },
        profile:{
            type:String
        }
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
});
const userstateschema = new Schema({
    month:{
        type:String,
        required:true
    },
    numOfUsers:{
        type:Number,
        required:true
    },
    createdBy:{
        userid:{
            type:String
        },
        name:{
            type:String
        },
        email:{
            type:String
        },
        profile:{
            type:String
        }
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
});
const appointmentstatschema = new Schema({
    month:{
        type:String,
        required:true
    },
    numOfApp:{
        type:Number,
        required:true
    },
    createdBy:{
        userid:{
            type:String
        },
        name:{
            type:String
        },
        email:{
            type:String
        },
        profile:{
            type:String
        }
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
});

const Category = mongoose.model("Category", categortschema);
const UserState = mongoose.model("UserSTate", userstateschema);
const app_stat = mongoose.model("app_stat", appointmentstatschema);

export {Category,UserState,app_stat};