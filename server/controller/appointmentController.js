import Appointment from "../models/appointmentModel.js";
import Doctor from "../models/doctorModel.js";


export const makeAppointment = async(req,res)=>{
    try {
        const {id} = req.params
        const {patientName,patientEmail,Message,appointmentDate,appointmentTime,date} = req.body;
        const doctor = await Doctor.findById(id);
        if(!doctor){
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            })
        }
        if(doctor.available===false){
            return res.status(400).json({
                success: false,
                message: "Doctor is not available in this time"
            })
        }
        const existingBookedSlot = await Appointment.findOne({
            "doctorInfo.doctorId": id,
            appointmentDate,
            appointmentTime
        }); 
        if(existingBookedSlot){
            return res.status(400).json({
                success: false,
                message: "Doctor has already booked an appointment in this slot select another slot"
            })
        }
        if(!patientName || !patientEmail || !appointmentDate || !appointmentTime || !Message){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        const patientInfo = {
            patientId: req.user._id,
            patientName:patientName,
            profile:req.user.profile,
            patientEmail:patientEmail,
            Message:Message
        }
        const doctorInfo = {
            doctorId: doctor._id,
            doctorName: doctor.name,
            profile: doctor.profile,
            doctorEmail: doctor.email
        }
        const appointment = await Appointment.create({patientInfo, doctorInfo,date, appointmentDate, appointmentTime,amount:doctor.fees})
        doctor.TotalAppointments +=1
        await doctor.save();
        res.status(200).json({
            success: true,
            message: "Appointment made successfully",
            appointment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const AllAppointments = async(req,res)=>{
    try {
        const appointments = await Appointment.find();
        if(!appointments){
            return res.status(404).json({
                success: false,
                message: "No appointments found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Appointments fetched successfully",
            appointments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const DoctorAppointments = async(req,res)=>{
    try {
        const appointments = await Appointment.find({"doctorInfo.doctorId":req.doctor._id,"deletedBy.doctor":false});
        if(!appointments){
            return res.status(404).json({
                success: false,
                message: "No appointments found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Appointments fetched successfully",
            appointments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const PatientAppointments = async(req,res)=>{
    try {
        const appointments = await Appointment.find({"patientInfo.patientId":req.user._id,"deletedBy.patient":false});
        if(!appointments){
            return res.status(404).json({
                success: false,
                message: "No appointments found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Appointments fetched successfully",
            appointments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const PatientCancelAppointment = async(req,res)=>{
    try {
        const {id} = req.params;
        const appointment = await Appointment.findById(id);
        if(!appointment){
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            })
        }
        if(appointment.patientInfo.patientId.toString()!==req.user._id.toString()){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to cancel this appointment"
            })
        }
        if(appointment.isCanceled===true){
            return res.status(400).json({
                success: false,
                message: "appointment is already canceled by other party"
            })
        }
        appointment.isCanceled = true;
        await appointment.save();
        const doctor = await Doctor.findById(appointment.doctorInfo.doctorId);
        doctor.canceledApp +=1;
        await doctor.save();
        res.status(200).json({
            success: true,
            message: "Appointment canceled successfully",
            appointment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const DoctorCancelAppointment = async(req,res)=>{
    try {
        const {id} = req.params;
        const appointment = await Appointment.findById(id);
        if(!appointment){
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            })
        }
        if(appointment.deletedBy.patient===true){
            return res.status(400).json({
                success: false,
                message: "patient already deleted appointment so you delete this appointment"
            })
        }
        if(appointment.doctorInfo.doctorId.toString()!==req.doctor._id.toString()){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to cancel this appointment"
            })
        }
        if(appointment.isCanceled===true){
            return res.status(400).json({
                success: false,
                message: "appointment is already canceled by other party"
            })
        }
        if(appointment.paymentInfo===true){
            return res.status(400).json({
                success: false,
                message: "Cannot cancel appointment with Paid Payment Status"
            })
        }
        appointment.isCanceled = true;
        await appointment.save();
        const doctor = await Doctor.findById(req.doctor._id);
        doctor.canceledApp +=1
        await doctor.save();
        res.status(200).json({
            success: true,
            message: "Appointment canceled successfully",
            appointment,
            doctor
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const DoctorToggleComepetedAppointment = async(req,res)=>{
    try {
        const {id} = req.params;
        const appointment = await Appointment.findById(id);
        const doctor = await Doctor.findById(req.doctor._id);
        if(!appointment){
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            })
        }
        if(appointment.isCanceled===true){
            return res.status(400).json({
                success: false,
                message: "Cannot complete appointment with Canceled Status"
            })
        }
        appointment.isCompleted = true;
        await appointment.save();
        
        if(appointment.paymentInfo===false){
          doctor.earned += appointment.amount;
          doctor.completedApp +=1
          await doctor.save();
        }else{
            doctor.completedApp +=1
            await doctor.save(); 
        }
        res.status(200).json({
            success: true,
            message: "Appointment Completed successfully",
            appointment,
            doctor
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const PatientDeleteAppointment = async(req,res)=>{
    try {
        const appointment = await Appointment.findById(req.params.id);
        if(!appointment){
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            })
        }
        if(req.user._id.toString()!==appointment.patientInfo.patientId.toString()){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this appointment"
            })
        }
        // if(appointment.isCompleted===false){
        //     return res.status(403).json({
        //         success: false,
        //         message: "First you cancel this appointment then delete"
        //     })   
        // }
        if(appointment.paymentInfo===true && appointment.isCompleted===false){
            return res.status(403).json({
                success: false,
                message: "You sure to delete paid uncomplete appointment ,if yes then first you cancel"
            })   
        }
        appointment.deletedBy.patient = true
        await appointment.save();
        if(appointment.deletedBy.user && appointment.deletedBy.doctor && appointment.deletedBy.admin){
            await appointment.deleteOne();
        }
        res.status(200).json({
            success: true,
            message: "Appointment deleted successfully",
            appointment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const DoctorDeleteAppointment = async(req,res)=>{
    try {
        const appointment = await Appointment.findById(req.params.id);
        if(!appointment){
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            })
        }
        if(req.doctor._id.toString()!==appointment.doctorInfo.doctorId.toString()){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this appointment"
            })
        }
        appointment.deletedBy.doctor = true
        await appointment.save();
        if(appointment.deletedBy.user && appointment.deletedBy.doctor && appointment.deletedBy.admin){
            await appointment.deleteOne();
        }
        res.status(200).json({
            success: true,
            message: "Appointment deleted successfully",
            appointment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const AdminDeleteAppointment = async(req,res)=>{
    try {
        const appointment = await Appointment.findById(req.params.id);
        if(!appointment){
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            })
        }
        if(appointment.deletedBy.user===false || appointment.deletedBy.doctor===false){
            return res.status(403).json({
                success: false,
                message: "you delete appointment, if user and octor delete appointment"
            })
        }
        appointment.deletedBy.admin = true
        await appointment.save();
        if(appointment.deletedBy.patient===true && appointment.deletedBy.doctor===true && appointment.deletedBy.admin===true){
            await appointment.deleteOne();
        }
        res.status(200).json({
            success: true,
            message: "Appointment deleted successfully",
            appointment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}