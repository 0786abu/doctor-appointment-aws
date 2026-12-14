import axios from "axios"
import toast from "react-hot-toast";
import { createLoading, setDeletePatient, setError, setPateintRegister, setPatientLoading, setPatients, setUpdateADminuser } from "../slice/authSlice";

export const PatientRegister = (patient,navigate)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.post("http://localhost/api/user/register",patient,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast(data.message)
        navigate("/verify-email")
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}
export const VerifyEMailOTP = (otpcode,navigate)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.post("http://localhost/api/user/verify",{otpcode},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setPateintRegister(data.user));
        toast(data.message)
        localStorage.setItem("medicare_user", JSON.stringify(data.user))
        navigate("/")
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}

export const UserLogin = (patient,navigate)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.post("http://localhost/api/user/login",patient,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setPateintRegister(data.user));
        toast.success(data.message)
        localStorage.setItem("medicare_user", JSON.stringify(data.user))
        navigate("/")
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}

export const DoctorLogin = (doctor,navigate)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.post("http://localhost/api/doctor/doctorLogin",doctor,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setPateintRegister(data.doctor));
        toast(data.message)
        localStorage.setItem("medicare_user", JSON.stringify(data.doctor))
        navigate("/")
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}

export const LogOut = ()=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.get("http://localhost/api/user/logout",{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast(data.message)
        localStorage.removeItem("medicare_user")
        setTimeout(() => {
            window.location.reload();
        }, 100);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}
export const UpdatePatientProfle = (patient)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.put("http://localhost/api/user/updateProfile",patient,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setPateintRegister(data.user));
        toast(data.message)
        localStorage.setItem("medicare_user", JSON.stringify(data.user))
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}
export const AllPatient = (date)=>async(dispatch)=>{
    dispatch(setPatientLoading())
    try {
        const queryParams = new URLSearchParams();
        if(date) queryParams.append("date",date)
        const {data} = await axios.get(`http://localhost/api/user/allpatients?${queryParams.toString()}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setPatients(data.users));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setPatientLoading(false))
    }
}
export const AdminDeletePatient = (id)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.delete(`http://localhost/api/user/admin-delete/${id}`,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setDeletePatient(data.user));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}
export const AdminUpdateuser = (role,id,close)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.put(`http://localhost/api/user/admin-update/${id}`,{role},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        dispatch(setUpdateADminuser(data.user));
        toast.success(data.message)
        setTimeout(() => {
            close()
        }, 200);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}
// eslint-disable-next-line react-refresh/only-export-components
export const Update_Password_Admin = (profile)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.put(`http://localhost/api/user/changePassword`,profile,{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        localStorage.setItem("medicare_user", JSON.stringify(data.user))
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}

// eslint-disable-next-line react-refresh/only-export-components
export const Forgot_Passwordd = (email)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.post(`http://localhost/api/user/forgot-password`,{email},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast.success(data.message);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}
// eslint-disable-next-line react-refresh/only-export-components
export const Reset_Passwordd = (password,token,navigate)=>async(dispatch)=>{
    dispatch(createLoading())
    try {
        const {data} = await axios.put(`http://localhost/api/user/reset-password/${token}`,{password},{
            headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
        });
        toast.success(data.message);
        navigate("/login")
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(createLoading(false))
    }
}