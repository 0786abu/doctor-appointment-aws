import Stripe from "stripe";
import dotenv from "dotenv";
import Appointment from "../models/appointmentModel.js";
import Doctor from "../models/doctorModel.js";
dotenv.config(); // Load .env variables

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const MakePaymentStrinp = async(req,res)=>{
    try {
        const {amount} = req.body;
        const {id} = req.params;
        const paymentIntent = await stripe.paymentIntents.create({
            amount:amount*100,
            currency: "usd",
            description: "Appointment Payment"
        });
        if(paymentIntent.id){
            const appointment = await Appointment.findById(id);
            appointment.paymentInfo = true
            await appointment.save();
            const doctor = await Doctor.findById(appointment.doctorInfo.doctorId);
            doctor.earned +=amount
            await doctor.save();
        }
        res.status(200).json({
            success: true,
            message: "Payment successful",
            paymentIntent
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const STRIPE_API_KEY = async(req,res)=>{
    res.status(200).json({
        success: true,
        api_key: process.env.STRIPE_API_KEY
    });
}