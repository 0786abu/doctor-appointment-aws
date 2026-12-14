/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import { setADminLaunchDoctor, setAdminMakeDoctorFeatured, setChangeAvailbale, setCreateDoctorLoading, setCreateReview, setDoctor, setDoctorLoading, setDoctorProfile, setDoctors, setError, setFeaturedDoctors, setLaunchLoading, setResendLoading, setReviewLoading, setUpdatedocLoading, setUpdateProfile } from "../slice/doctorSlice";
import toast from "react-hot-toast";

export const fetch_Doctors = (type,name)=>async(dispatch)=>{
    dispatch(setDoctorLoading())
    try {
        const queryParams = new URLSearchParams();
        if(type) queryParams.append("type",type)
        if(name) queryParams.append("name",name)
        const {data} = await axios.get(`http://localhost/api/doctor/alldoctors?${queryParams.toString()}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setDoctors(data.doctors))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
export const Admin_fetch_Doctors = (type,name,isLaunched,featured)=>async(dispatch)=>{
    dispatch(setDoctorLoading())
    try {
        const queryParams = new URLSearchParams();
        if(type) queryParams.append("type",type)
        if(name) queryParams.append("name",name)
            if (isLaunched === true || isLaunched === false) {
                queryParams.append("isLaunched", isLaunched);
              }
            if (featured === true || featured === false) {
                queryParams.append("featured", featured);
              }
        const {data} = await axios.get(`http://localhost/api/doctor/admin-alldoctors?${queryParams.toString()}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setDoctors(data.doctors))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
export const VerifyEMailOTPDoctor = (otpcode,navigate)=>async(dispatch)=>{
    dispatch(setCreateDoctorLoading())
    try {
        const {data} = await axios.post("http://localhost/api/doctor/verify",{otpcode},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast(data.message)
        navigate("/")
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateDoctorLoading(false))
    }
}
export const VerifyEmailAgain = (otpcode,close)=>async(dispatch)=>{
    dispatch(setCreateDoctorLoading())
    try {
        const {data} = await axios.post("http://localhost/api/doctor/verify",{otpcode},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setDoctorProfile(data.doctor))
        toast("Verified Successfull")
        localStorage.removeItem("success")
        setTimeout(() => {
            close()
        }, 100);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateDoctorLoading(false))
    }
}
export const ResendEmailDoctor = (email,setTimer)=>async(dispatch)=>{
    dispatch(setResendLoading())
    try {
        const {data} = await axios.post("http://localhost/api/doctor/resend",{email},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast(data.message)
        setTimer(120);;
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setResendLoading(false))
    }
}
export const ResendEmailDoctorAgain = (email)=>async(dispatch)=>{
    dispatch(setResendLoading())
    try {
        const {data} = await axios.post("http://localhost/api/doctor/resend",{email},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        localStorage.setItem("success",JSON.stringify("ready"))
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setResendLoading(false))
    }
}
export const Doctor_Registered = (doctorr,navigate)=>async(dispatch)=>{
    dispatch(setCreateDoctorLoading())
    try {
        const {data} = await axios.post("http://localhost/api/doctor/doctor-registered",doctorr,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast(data.message)
        navigate("/email-verify")
        localStorage.setItem("dotor-email",JSON.stringify(data.email))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateDoctorLoading(false))
    }
}
export const Create_Doctor = (doctorr)=>async(dispatch)=>{
    dispatch(setCreateDoctorLoading())
    try {
        const {data} = await axios.post("http://localhost/api/doctor/adddoctor",doctorr,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateDoctorLoading(false))
    }
}
export const Fetch_Doctor_Detail = (id)=>async(dispatch)=>{
    dispatch(setDoctorLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/doctor/doctor/${id}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setDoctor(data.doctor))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
export const Fetch_Doctor_Profile = ()=>async(dispatch)=>{
    dispatch(setDoctorLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/doctor/doctor-profile`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setDoctorProfile(data.doctor))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
export const Fetch_Featured_Doctors = ()=>async(dispatch)=>{
    dispatch(setDoctorLoading())
    try {
        const {data} = await axios.get("http://localhost/api/doctor/featuredDoctor",{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setFeaturedDoctors(data.doctors))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}

export const Create_DOctor_Review = (review,id)=>async(dispatch)=>{
    dispatch(setReviewLoading())
    try {
        const {data} = await axios.post(`http://localhost/api/doctor/create-review/${id}`,review,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setCreateReview(data.doctor))
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setReviewLoading(false))
    }
}

export const Update_Doctor_Profile = (profile,id)=>async(dispatch)=>{
    dispatch(setUpdatedocLoading())
    try {
        const {data} = await axios.put(`http://localhost/api/doctor/doctorUpdateProfile/${id}`,profile,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setUpdateProfile(data.doctor))
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setUpdatedocLoading(false))
    }
}
export const Update_Password = (profile)=>async(dispatch)=>{
    dispatch(setUpdatedocLoading())
    try {
        const {data} = await axios.put(`http://localhost/api/doctor/changePassword`,profile,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        localStorage.setItem("medicare_user", JSON.stringify(data.doctor))
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setUpdatedocLoading(false))
    }
}


export const Change_Availability = ()=>async(dispatch)=>{
    dispatch(setUpdatedocLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/doctor/change-available`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setChangeAvailbale(data.doctor))
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setUpdatedocLoading(false))
    }
}
export const Change_Featured = (id)=>async(dispatch)=>{
    dispatch(setCreateDoctorLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/doctor/change-featured/${id}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setAdminMakeDoctorFeatured(data.doctor))
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateDoctorLoading(false))
    }
}
export const Launch_Doctor = (id)=>async(dispatch)=>{
    dispatch(setLaunchLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/doctor/doctor-launch/${id}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setADminLaunchDoctor(data.doctor))
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setLaunchLoading(false))
    }
}