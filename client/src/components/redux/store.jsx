import { configureStore } from "@reduxjs/toolkit";
import Auth from "./slice/authSlice"
import Doctor from "./slice/doctorSlice"
import Appointment from "./slice/appointmentSlice"
import Extra from "./slice/extraSlice"
import Contact from "./slice/contactSlice"

const store = configureStore({
    reducer:{
        Auth,
        Doctor,
        Appointment,
        Extra,
        Contact
    }
})

export default store;