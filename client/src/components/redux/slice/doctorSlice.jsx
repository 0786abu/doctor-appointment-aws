import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    doctors:[],
    featureddoctors:[],
    doctor:null,
    doctorProfile:null,
    reviewloading:false,
    updateloading:false,
    createloading:false,
    resendloading:false,
    launchloading:false,
    error:null
}

const doctorSlice = createSlice({
    name:"Doctor",
    initialState,
    reducers:{
        setDoctors:(state,action)=>{
            state.doctorloading = false
            state.error = null
            state.doctors = action.payload
        },
        setChangeAvailbale:(state,action)=>{
            state.updateloading = false
            state.error = null
            state.doctorProfile = action.payload
        },
        setDoctor:(state,action)=>{
            state.doctorloading = false,
            state.error = null
            state.doctor = action.payload
        },
        setUpdateProfile:(state,action)=>{
            state.updateloading = false,
            state.doctorProfile = action.payload
        },
        setDoctorProfile:(state,action)=>{
            state.doctorloading = false,
            state.error = null
            state.doctorProfile = action.payload
        },
        setFeaturedDoctors:(state,action)=>{
            state.doctorloading = false,
            state.error = null
            state.featureddoctors = action.payload
        },
        setCreateReview:(state,action)=>{
            state.reviewloading = false
            state.error = null
            state.doctor = action.payload
        },
        setAdminMakeDoctorFeatured:(state,action)=>{
            state.createloading = false,
            state.error = null
            state.doctor = action.payload
        },
        setADminLaunchDoctor:(state,action)=>{
            state.launchloading = false,
            state.error = null
            state.doctor = action.payload
        },
        setDoctorLoading:(state)=>{
            state.doctorloading = true
        },
        setReviewLoading:(state,action)=>{
            if(action.payload === undefined){
                state.reviewloading = true
            }else{
                state.reviewloading = action.payload
            }
        },
        setResendLoading:(state,action)=>{
            if(action.payload === undefined){
                state.resendloading = true
            }else{
                state.resendloading = action.payload
            }
        },
        setCreateDoctorLoading:(state,action)=>{
            if(action.payload === undefined){
                state.createloading = true
            }else{
                state.createloading = action.payload
            }
        },
        setUpdatedocLoading:(state,action)=>{
            if(action.payload === undefined){
                state.updateloading = true
            }else{
                state.updateloading = action.payload
            }
        },
        setLaunchLoading:(state,action)=>{
            if(action.payload === undefined){
                state.launchloading = true
            }else{
                state.launchloading = action.payload
            }
        },
        setError:(state,action)=>{
            state.error = action.payload
        }
    }
})

export const {setDoctors,setLaunchLoading,setADminLaunchDoctor,setAdminMakeDoctorFeatured,setResendLoading,setUpdateProfile,setUpdatedocLoading,setCreateDoctorLoading,setCreateReview,setReviewLoading,setDoctorProfile,setDoctor, setFeaturedDoctors, doctorloading, setError,setDoctorLoading, setChangeAvailbale} = doctorSlice.actions


export default doctorSlice.reducer;