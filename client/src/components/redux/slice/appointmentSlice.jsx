import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    appointments:[],
    allappointments:[],
    app_createloading:false,
    appointmentloading:false,
    paymentloading:false,
    cancelloading:false,
    deleteloading:false,
    completeloading:false,
    error:null
}

const appointmentSlice = createSlice({
    name:"appointment",
    initialState,
    reducers:{
        setAppointments:(state,action)=>{
            state.appointmentloading = false
            state.error = null
            state.appointments = action.payload
        },
        setAllAppointments:(state,action)=>{
            state.appointmentloading = false
            state.error = null
            state.allappointments = action.payload
        },
        setApp_CreateLoading:(state,action)=>{
            if(action.payload === undefined){
                state.app_createloading = true
            }else{
                state.app_createloading = action.payload
            }
        },
        setCancelToogle:(state,action)=>{
            state.cancelloading = false
            state.error = null
            state.appointments = state.appointments.map(item=>item._id === action.payload._id ? {...item,isCanceled:true} : item);
        },
        setCompletedToogle:(state,action)=>{
            state.completeloading = false
            state.error = null
            state.appointments = state.appointments.map(item=>item._id === action.payload._id ? {...item,isCompleted:true} : item);
        },
        setPatientDeleteAppointmentToogle:(state,action)=>{
            state.cancelloading = false
            state.error = null
            state.appointments = state.appointments.filter(item=>item._id !== action.payload._id);
        },
        setAdminDeleteAppointmentToogle:(state,action)=>{
            state.cancelloading = false
            state.error = null
            state.allappointments = state.allappointments.filter(item=>item._id !== action.payload._id);
        },
        setPaymentLoading:(state,action)=>{
            if(action.payload === undefined){
                state.paymentloading = true
            }else{
                state.paymentloading = action.payload
            }
        },
        setDeleteLoading:(state,action)=>{
            if(action.payload === undefined){
                state.deleteloading = true
            }else{
                state.deleteloading = action.payload
            }
        },
        setCompleteLoading:(state,action)=>{
            if(action.payload === undefined){
                state.completeloading = true
            }else{
                state.completeloading = action.payload
            }
        },
        setCancelLoading:(state,action)=>{
            if(action.payload === undefined){
                state.cancelloading = true
            }else{
                state.cancelloading = action.payload
            }
        },
        setAppointmentLoading:(state)=>{
            state.appointmentloading = true
        },
        setError:(state,action)=>{
            state.error = action.payload
        },
    }
})

export const {setApp_CreateLoading,setAdminDeleteAppointmentToogle,setAllAppointments,setCompleteLoading,setCompletedToogle,setDeleteLoading,setPatientDeleteAppointmentToogle,setCancelLoading,setCancelToogle, setError,setAppointmentLoading,setAppointments, setPaymentLoading} = appointmentSlice.actions

export default appointmentSlice.reducer;