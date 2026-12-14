/* eslint-disable react-refresh/only-export-components */
import axios from "axios"
import { setAppStat, setAppStats, setCategories, setCategory, setCategoryloading, setCreateAppStat, setCreateCategory, setCreateLoading, setCreateUserStat, setDeleteAppStat, setDeleteLoading, setDeleteUserStat, setError, setFinance, setFinanceLoading, setUpdateAppStat, setUpdateCatgory, setUpdateUserStat, setUserStat, setUserStatLoading, setUserStats } from "../slice/extraSlice";
import toast from "react-hot-toast";

export const fetch_Categories = ()=>async(dispatch)=>{
    dispatch(setCategoryloading())
    try {
        const {data} = await axios.get("http://localhost/api/extra/categories",{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setCategories(data.categories));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Fetch_Category = (id)=>async(dispatch)=>{
    // dispatch(setCategoryloading())
    try {
        const {data} = await axios.get(`http://localhost/api/extra/category/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setCategory(data.category));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        // toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Update_Category = (category,id,close)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.put(`http://localhost/api/extra/update-category/${id}`,category,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setUpdateCatgory(data.category));
        toast.success(data.message)
        setTimeout(() => {
            close()
        }, 200);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}
export const CreateCategory = (category)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.post("http://localhost/api/extra/create",category,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setCreateCategory(data.category));
        toast.success(data.message);
        // setTimeout(() => {
        //     close()
        // }, 200);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}




export const Fetch_UserStats = ()=>async(dispatch)=>{
    dispatch(setUserStatLoading())
    try {
        const {data} = await axios.get("http://localhost/api/extra/userstat-stats",{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setUserStats(data.stats));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Fetch_UserStat = (id)=>async(dispatch)=>{
    // dispatch(setCategoryloading())
    try {
        const {data} = await axios.get(`http://localhost/api/extra/userstat-stat/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setUserStat(data.state));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Update_userStat = (stat,id,close)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.put(`http://localhost/api/extra/userstat-update/${id}`,stat,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setUpdateUserStat(data.state));
        toast.success(data.message)
        setTimeout(() => {
            close()
        }, 200);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}
export const Delete_UserStat = (id)=>async(dispatch)=>{
    dispatch(setDeleteLoading())
    try {
        const {data} = await axios.delete(`http://localhost/api/extra/userstat-delete/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setDeleteUserStat(data.state));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setDeleteLoading(false))
    }
}
export const CreateUsetStat = (stat,close)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.post("http://localhost/api/extra/userstat-create",stat,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setCreateUserStat(data.state));
        toast.success(data.message);
        setTimeout(() => {
            close()
        }, 200);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}


export const Fetch_AppStats = ()=>async(dispatch)=>{
    dispatch(setUserStatLoading())
    try {
        const {data} = await axios.get("http://localhost/api/extra/appstat-stats",{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setAppStats(data.stats));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Fetch_AppStat = (id)=>async(dispatch)=>{
    // dispatch(setCategoryloading())
    try {
        const {data} = await axios.get(`http://localhost/api/extra/appstat-stat/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setAppStat(data.state));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}
export const Update_AppStat = (stat,id,close)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.put(`http://localhost/api/extra/appstat-update/${id}`,stat,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setUpdateAppStat(data.state));
        toast.success(data.message)
        setTimeout(() => {
            close()
        }, 200);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}
export const Delete_AppStat = (id)=>async(dispatch)=>{
    dispatch(setDeleteLoading())
    try {
        const {data} = await axios.delete(`http://localhost/api/extra/appstat-delete/${id}`,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setDeleteAppStat(data.state));
        toast.success(data.message)
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setDeleteLoading(false))
    }
}
export const CreateAppStat = (stat,close)=>async(dispatch)=>{
    dispatch(setCreateLoading())
    try {
        const {data} = await axios.post("http://localhost/api/extra/appstat-create",stat,{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setCreateAppStat(data.state));
        toast.success(data.message);
        setTimeout(() => {
            close()
        }, 200);
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    } finally {
        dispatch(setCreateLoading(false))
    }
}
export const FinanceData = ()=>async(dispatch)=>{
    dispatch(setFinanceLoading())
    try {
        const {data} = await axios.get("http://localhost/api/extra/finance-get",{
            withCredentials:true,
            headers:{
                'Content-Type':'application/json'
            }
        });
        dispatch(setFinance(data.data));
    } catch (error) {
        dispatch(setError(error?.response?.data?.message || error?.response?.data?.error))
        toast.error(error?.response?.data?.message || error?.response?.data?.error)
    }
}