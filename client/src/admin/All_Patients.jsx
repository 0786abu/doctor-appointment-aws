
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import { AdminDeletePatient, AdminUpdateuser, AllPatient } from '../components/redux/action/authAction';
import { Delete } from '@mui/icons-material';
import Loader from '../components/Loader';
import { Button } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Edit } from 'lucide-react';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const All_Patients = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user,allpatients,patientloading,createloading} = useSelector((state)=>state.Auth);
    const [itemid ,setItemid] = useState("")
    const [User, setUser] = useState();
    const [role, setRole] = useState("")
    const [date, setDate] = useState("")
    const [open, setOpen] = useState(false);
  const handleOpen = (user) => {
    setOpen(true);
    if(user){
      setUser(user)
    setRole(user.role)
    }
    console.log(role)
    
  }
  const handleClose = () => {
    setOpen(false);
    setUser()
    setRole("")
  }


    const formatDate = (date) => {
      if (!date) return "Not provided"
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }
    const dispatch = useDispatch();

    const handleUpdate = (e)=>{
      e.preventDefault();
      dispatch(AdminUpdateuser(role,User._id,handleClose()))
    }

    useEffect(()=>{
        dispatch(AllPatient(date))
    },[dispatch,date])

    const handleDelete = (id)=>{
        setItemid(id)
        dispatch(AdminDeletePatient(id))
    }


  return (
   <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h4" component="h2">
            Update User
          </Typography>
          <form action="" onSubmit={handleUpdate}>
            <select value={role} onChange={(e)=>setRole(e.target.value)}  className=' w-full h-10 border border-gray-200 outline-none'>
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
            <div className=' mt-2'><Button type='submit' variant='contained'>
              {createloading ? (
                <>
                Update
                 <svg
                 xmlns="http://www.w3.org/2000/svg"
                 width="18px"
                 fill="#fff"
                 className="ml-2 inline animate-spin"
                 viewBox="0 0 24 24"
               >
                 <path
                   d="M12 22c5.421 0 10-4.579 10-10h-2c0 4.337-3.663 8-8 8s-8-3.663-8-8c0-4.336 3.663-8 8-8V2C6.579 2 2 6.58 2 12c0 5.421 4.579 10 10 10z"
                   data-original="#000000"
                 />
               </svg>
               </>
              ):"Update"}</Button></div>
          </form>
        </Box>
      </Modal>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">  
      <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Patients ({allpatients?.length})</h2>
       </div>
     {patientloading ? (<Loader vh={60}/>):(
         <div className="flex flex-col mt-6">
          <div className='m-2'>
          <input
  type="month"
  value={date}
  onChange={(e) => setDate(e.target.value)}
  className="md:w-[400px] w-full h-10 rounded-md border-b border-gray-200 outline-none"
/>
          </div>
         <div className="m-1.5 overflow-x-auto shadow-lg rounded-lg border border-gray-200">
           <div className="p-1.5 min-w-full inline-block align-middle">
             <div className="overflow-hidden">
               <table className="min-w-full">
                 <thead>
                   <tr>
                     <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Profile</th>
                     <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Address</th>
                     <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">JoinedAt</th>
                     <th scope="col" className="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase">D.O.B</th>
                     <th scope="col" className="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase">Phone</th>
                     <th scope="col" className="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase">Action</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-200">
                   {allpatients?.map((patient)=>{
                       return(
                           <tr key={patient._id}>
                     <td className="px-6 py-4 flex items-center gap-2 relative whitespace-nowrap text-sm font-medium text-gray-800">
                       <div className=' absolute top-[50%] -translate-y-[50%] right-10 border border-green-200 rounded-md rotate-45 px-4 py-1'>
                           <p className={` font-sans ${patient.isVerified===true ? "text-green-500":"text-red-500"}`}>{patient.isVerified===true ? "Verified":"Not Verified"}</p>
                       </div>
                       <img src={patient.profile} className='w-12 h-12 rounded-full object-cover' alt="" />
                       <div>
                           <p className="text-sm font-sans font-[350]">{patient.name}</p>
                           <p className="text-sm font-sans font-[350]">{patient.email}</p>
                       </div>
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{patient.address}</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800"><button title={patient.date}>{formatDate(patient.date)}</button></td>
                     <td className="px-6 py-4 whitespace-nowrap text-end text-sm font-medium">
                     {formatDate(patient.dateOfBirth)}
                     </td>
                     <td className="px-6 py-4 whitespace-nowrap text-end text-sm font-medium">
                     {patient.phone}
                     </td>
                     <td className="px-6 py-4 space-x-2 whitespace-nowrap text-end text-sm font-medium">
                     <Button onClick={()=>handleDelete(patient._id)}>{createloading &&(itemid === patient._id) ? (
         <svg
         xmlns="http://www.w3.org/2000/svg"
         width="18px"
         fill="#fff"
         className="ml-2 inline animate-spin"
         viewBox="0 0 24 24"
       >
         <path
           d="M12 22c5.421 0 10-4.579 10-10h-2c0 4.337-3.663 8-8 8s-8-3.663-8-8c0-4.336 3.663-8 8-8V2C6.579 2 2 6.58 2 12c0 5.421 4.579 10 10 10z"
           data-original="#000000"
         />
       </svg>
       ):(
        <Delete sx={{":hover":{color:"red",transition:"all 0.4s"}}}/>
       )}</Button>
       <Button onClick={()=>handleOpen(patient)}><Edit/></Button>
                     </td>
                   </tr>
                       )
                   })}
                 </tbody>
               </table>
             </div>
           </div>
         </div>
       </div>    
     )}
        </div>
    </div>
   </div>
   
  )
}

export default All_Patients