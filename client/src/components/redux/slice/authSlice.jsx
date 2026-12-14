import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    user:JSON.parse(localStorage.getItem("medicare_user")) ?? null,
    allpatients:[],
    patientloading:false,
    createloading:false,
    error:null
}

const authSlice = createSlice({
    name:"Auth",
    initialState,
    reducers:{
        setPateintRegister:(state,action)=>{
            state.createloading = false,
            state.error = null
            state.user = action.payload
        },
        setPatients:(state,action)=>{
            state.patientloading = false,
            state.error = null
            state.allpatients = action.payload
        },
        setDeletePatient:(state,action)=>{
            state.createloading = false,
            state.error = null
            state.allpatients = state.allpatients.filter((item)=>item._id !== action.payload._id)
        },
        setUpdateADminuser:(state,action)=>{
            state.createloading = false,
            state.error = null
            state.allpatients = state.allpatients.map((item)=>item._id === action.payload._id ? action.payload : item)
        },
        createLoading:(state,action)=>{
            if(action.payload === undefined){
                state.createloading = true
            }else{
                state.createloading = action.payload
            }
        },
        setPatientLoading:(state,action)=>{
            if(action.payload === undefined){
                state.patientloading = true
            }else{
                state.patientloading = action.payload
            }
        },
        setError:(state,action)=>{
            state.error = action.payload
        }
    }
})

export const {setPateintRegister,setDeletePatient, createLoading, setError,setPatientLoading,setPatients,setUpdateADminuser} = authSlice.actions

export default authSlice.reducer;