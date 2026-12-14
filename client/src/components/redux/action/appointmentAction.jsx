/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import { setAdminDeleteAppointmentToogle, setAllAppointments, setApp_CreateLoading, setAppointmentLoading, setAppointments, setCancelLoading, setCancelToogle, setCompletedToogle, setCompleteLoading, setDeleteLoading, setError, setPatientDeleteAppointmentToogle } from "../slice/appointmentSlice";
import toast from "react-hot-toast";

export const createAppointment = (appointmentData,id,navigate)=>async(dispatch)=>{
    dispatch(setApp_CreateLoading())
    try {
        const {data} = await axios.post(`http://localhost/api/appointment/create/${id}`,appointmentData,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast.success(data.message)
        navigate("/my-appointments")
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setApp_CreateLoading(false))
    }
}
export const AllAppointments = ()=>async(dispatch)=>{
    dispatch(setAppointmentLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/appointment/all-appointments`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setAllAppointments(data.appointments))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const DoctorAppointments = ()=>async(dispatch)=>{
    dispatch(setAppointmentLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/appointment/doctor-appointments`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setAppointments(data.appointments))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const PatientAppointments = ()=>async(dispatch)=>{
    dispatch(setAppointmentLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/appointment/patient-appointments`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setAppointments(data.appointments))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const PatientCancelAppointment = (id)=>async(dispatch)=>{
    dispatch(setCancelLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/appointment/patient-cancel/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        console.log(data)
        dispatch(setCancelToogle(data.appointment));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCancelLoading(false))
    }
}
export const DoctorCancelAppointment = (id)=>async(dispatch)=>{
    dispatch(setCancelLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/appointment/doctor-cancel/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setCancelToogle(data.appointment));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCancelLoading(false))
    }
}
export const PatientDeleteAppointment = (id)=>async(dispatch)=>{
    dispatch(setDeleteLoading())
    try {
        const {data} = await axios.delete(`http://localhost/api/appointment/patient-delete/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setPatientDeleteAppointmentToogle(data.appointment));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setDeleteLoading(false))
    }
}
export const DoctorDeleteAppointment = (id)=>async(dispatch)=>{
    dispatch(setDeleteLoading())
    try {
        const {data} = await axios.delete(`http://localhost/api/appointment/doctor-delete/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setPatientDeleteAppointmentToogle(data.appointment));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setDeleteLoading(false))
    }
}
export const AdminDeleteAppointment = (id)=>async(dispatch)=>{
    dispatch(setCancelLoading())
    try {
        const {data} = await axios.delete(`http://localhost/api/appointment/admin-delete/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setAdminDeleteAppointmentToogle(data.appointment));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCancelLoading(false))
    }
}
export const DoctorCompeletdAppointment = (id)=>async(dispatch)=>{
    dispatch(setCompleteLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/appointment/doctor-completed/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setCompletedToogle(data.appointment));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCompleteLoading(false))
    }
}