import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    categories:[],
    finance:null,
    financeloading:false,
    categori:null,
    createloading:false,
    categoryloading:false,
    error:null,
    userstats:[],
    statloading:false,
    deleteloading:false,
    userstat:null,
    appointmentstats:[],
    appointmentstat:null,
    apploading:false,
    appcreateloading:false
}

const extraSlice = createSlice({
    name:"Extra",
    initialState,
    reducers:{
        setCategories:(state,action)=>{
            state.categoryloading = false,
            state.error = null,
            state.categories = action.payload
        },
        setCreateAppStat:(state,action)=>{
            state.appcreateloading = false,
            state.error = null,
            state.appointmentstats.push(action.payload)
        },
        setAppStats:(state,action)=>{
            state.apploading = false,
            state.error = null,
            state.appointmentstats = action.payload
        },
        setFinance:(state,action)=>{
            state.financeloading = false,
            state.error = null,
            state.finance = action.payload
        },
        setUpdateAppStat:(state,action)=>{
            state.appcreateloading = false,
            state.error = null,
            state.appointmentstats = state.appointmentstats.map((item)=>item._id === action.payload._id ? action.payload : item)
        },
        setDeleteAppStat:(state,action)=>{
            state.deleteloading = false,
            state.error = null,
            state.appointmentstats = state.appointmentstats.filter((item)=>item._id !== action.payload._id)
        },
        setCreateUserStat:(state,action)=>{
            state.createloading = false,
            state.error = null,
            state.userstats.push(action.payload)
        },
        setUserStats:(state,action)=>{
            state.statloading = false,
            state.error = null,
            state.userstats = action.payload
        },
        setUpdateUserStat:(state,action)=>{
            state.createloading = false,
            state.error = null,
            state.userstats = state.userstats.map((item)=>item._id === action.payload._id ? action.payload : item)
        },
        setAppStat:(state,action)=>{
            state.appointmentstat = action.payload
        },
        setUserStat:(state,action)=>{
            state.userstat = action.payload
        },
        setCategory:(state,action)=>{
            state.categori = action.payload
        },
        setUpdateCatgory:(state,action)=>{
            state.createloading = false,
            state.error = null,
            state.categories = state.categories.map((item)=>item._id === action.payload._id ? action.payload : item)
        },
        setDeleteUserStat:(state,action)=>{
            state.deleteloading = false,
            state.error = null,
            state.userstats = state.userstats.filter((item)=>item._id !== action.payload._id)
        },
        setCreateCategory:(state,action)=>{
            state.createloading = false,
            state.error = null,
            state.categories.push(action.payload);
        },
        setCreateLoading:(state,action)=>{
            if(action.payload === undefined){
                state.createloading = true
            }else{
                state.createloading = action.payload
            }
        },
        setDeleteLoading:(state,action)=>{
            if(action.payload === undefined){
                state.deleteloading = true
            }else{
                state.deleteloading = action.payload
            }
        },
        setCreateAppLoading:(state,action)=>{
            if(action.payload === undefined){
                state.appcreateloading = true
            }else{
                state.appcreateloading = action.payload
            }
        },
        setCategoryloading:(state)=>{
            state.categoryloading = true
        },
        setAppStatLoading:(state)=>{
            state.apploading = true
        },
        setUserStatLoading:(state)=>{
            state.statloading = true
        },
        setFinanceLoading:(state)=>{
            state.financeloading = true
        },
        setError:(state,action)=>{
            state.error = action.payload
        }
    }
})

export const {setCategories,setFinance,setFinanceLoading,setCreateLoading,setError,setCategoryloading,setCreateCategory,setCategory,setUpdateCatgory,setCreateUserStat,setUserStatLoading,setUserStats,setUserStat,setUpdateUserStat,setDeleteLoading,setDeleteUserStat,setAppStatLoading,setAppStats,setCreateAppLoading,setCreateAppStat,setDeleteAppStat,setUpdateAppStat,setAppStat} = extraSlice.actions


export default extraSlice.reducer;