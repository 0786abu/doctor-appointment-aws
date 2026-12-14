import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    contacts:[],
    reports:[],
    reportloading:false,
    createreploading:false,
    contactloading:false,
    createloading:false,
    error:null
}

const contactSlice = createSlice({
    name:"Contact",
    initialState,
    reducers:{
        setCreateContact:(state,action)=>{
            state.createloading = false
            state.error = null
            state.contacts.push(action.payload)
        },
        setCreateReport:(state,action)=>{
            state.createreploading = false
            state.error = null
            state.reports.push(action.payload)
        },
        setContacts:(state,action)=>{
            state.contactloading = false
            state.error = null
            state.contacts = action.payload
        },
        setReports:(state,action)=>{
            state.reportloading = false
            state.error = null
            state.reports = action.payload
        },
        setDeleteReport:(state,action)=>{
            state.createloading = false
            state.error = null
            state.reports = state.reports.filter((item)=>item._id !== action.payload._id);
        },
        setAdminReportDoctor:(state,action)=>{
            state.createreploading = false
            state.error = null
            state.reports = state.reports.map((item)=>item._id === action.payload._id ? action.payload : item)
        },
        setDeleteContact:(state,action)=>{
            state.createloading = false
            state.error = null
            state.contacts = state.contacts.filter((item)=>item._id !== action.payload._id)
        },
        setCreateContactLoading:(state,action)=>{
            if(action.payload === undefined){
                state.createloading = true
            }else{
                state.createloading = action.payload
            }
        },
        setCreateReportLoading:(state,action)=>{
            if(action.payload === undefined){
                state.createreploading = true
            }else{
                state.createreploading = action.payload
            }
        },
        setError:(state,action)=>{
            state.error = action.payload
        },
        setContactloading:(state)=>{
            state.contactloading = true
        },
        setReportLoading:(state)=>{
            state.reportloading = true
        }
    }
})

export const {setContactloading,setAdminReportDoctor,setReportLoading,setReports,setCreateReportLoading,setCreateReport,setDeleteContact,setContacts,setCreateContact,setCreateContactLoading,setError,setDeleteReport,} = contactSlice.actions;

export default contactSlice.reducer