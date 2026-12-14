/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import { setAdminReportDoctor, setContactloading, setContacts, setCreateContact, setCreateContactLoading, setCreateReport, setCreateReportLoading, setDeleteContact, setDeleteReport, setError, setReportLoading, setReports } from "../slice/contactSlice";
import toast from "react-hot-toast";


export const Create_Contact = (contactt,setData)=>async(dispatch)=>{
    dispatch(setCreateContactLoading())
    try {
        const {data} = await axios.post(`http://localhost/api/contact/create`,contactt,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setCreateContact(data.contact))
        toast.success(data.message)
        setData({
            name:"",
            phone:"",
            email:"",
            message:""
        })
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    } finally {
        dispatch(setCreateContactLoading(false))
    }
}

export const Fetch_Contacts = ()=>async(dispatch)=>{
    dispatch(setContactloading())
    try {
        const {data} = await axios.get(`http://localhost/api/contact/getcontacts`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setContacts(data.contacts))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    }
}
export const Delete_Contact = (id)=>async(dispatch)=>{
    dispatch(setCreateContactLoading())
    try {
        const {data} = await axios.delete(`http://localhost/api/contact/delete/${id}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setDeleteContact(data.contact));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    } finally {
        dispatch(setCreateContactLoading(false))
    }
}

export const Create_Report = (id,message,close)=>async(dispatch)=>{
    dispatch(setCreateReportLoading())
    try {
        const {data} = await axios.post(`http://localhost/api/report/create/${id}`,{message},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setCreateReport(data.report))
        toast.success(data.message)
        close()
    } catch (error) {
        const errMsg = error?.response?.data?.message || error?.response?.data?.error;
        dispatch(setError(errMsg));
        toast.error(errMsg);
    } finally {
        dispatch(setCreateReportLoading(false))
    }
}
export const fetch_Reports = ()=>async(dispatch)=>{
    dispatch(setReportLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/report/reports`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setReports(data.reports))
    } catch (error) {
        const errMsg = error?.response?.data?.message || error?.response?.data?.error;
        dispatch(setError(errMsg));
        toast.error(errMsg);
    }
}
export const AdminReportDoctor = (id,close)=>async(dispatch)=>{
    dispatch(setCreateReportLoading())
    try {
        const {data} = await axios.get(`http://localhost/api/report/admin-report/${id}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setAdminReportDoctor(data.report));
        toast.success(data.message);
        close();
    } catch (error) {
        const errMsg = error?.response?.data?.message || error?.response?.data?.error;
        dispatch(setError(errMsg));
        toast.error(errMsg);
    } finally {
        dispatch(setCreateReportLoading(false))
    }
}
export const Delete_Report = (id)=>async(dispatch)=>{
    dispatch(setCreateContactLoading())
    try {
        const {data} = await axios.delete(`http://localhost/api/report/delete-report/${id}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setDeleteReport(data.report))
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
    } finally {
        dispatch(setCreateContactLoading(false))
    }
}
