"use client";
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import Loader from '../components/Loader';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Delete } from '@mui/icons-material';
import { Delete_Contact, Fetch_Contacts } from '../components/redux/action/contactAction';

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

const All_Contacts = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user} = useSelector((state)=>state.Auth);
    const {contactloading,contacts,createloading} = useSelector((state)=>state.Contact);
    const [message, setMessage] = useState("")

    const formatDate = (date) => {
      if (!date) return "Not provided"
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }


   
    const [open, setOpen] = useState(false);
    const handleOpen = (message) => {
        setMessage(message)
        setOpen(true);
    }
    const handleClose = () => setOpen(false);
    
    const dispatch = useDispatch();

    const handleDelete = (id)=>{
        dispatch(Delete_Contact(id))
    }

    useEffect(()=>{
        dispatch(Fetch_Contacts())
    },[dispatch])


  return (
   <div>
     <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Message
          </Typography>
          <div>
            <h2 className=' text-lg font-sans font-[350]'>{message}</h2>
          </div>
        </Box>
      </Modal>
    <div>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">       
      <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Categories</h2>
       </div>    
      {contactloading ? (<Loader vh={60}/>): contacts?.length===0 ? (
        <div className=' flex justify-center items-center h-[60vh]'>
            <h2 className="text-4xl font-sans font-extrabold">No contacts found</h2>
        </div>
      ):(
         <div className="flex flex-col m-2">
         <div className="m-1.5 overflow-x-auto border border-gray-200">
           <div className="p-1.5 min-w-full inline-block align-middle">
             <div className=" rounded-lg divide-y divide-gray-200">
               <div className="overflow-hidden">
                 <table className="min-w-full divide-y divide-gray-200">
                   <thead className="bg-gray-50">
                     <tr>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">name</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">email</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">phone</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Message</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">CreatedAt</th>
                       <th scope="col" className="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase">Action</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                    {contacts?.map((cate)=>{
                      return (
                        <tr key={cate._id}>
                        <td className="px-6 flex items-center gap-2 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                          {cate.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                        {cate.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{cate.phone}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{cate.message.slice(0,20)}... <span onClick={()=>handleOpen(cate.message)} className=' text-sm text-cyan-500 hover:underline cursor-pointer'>See More</span></td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{formatDate(cate.createdAt)}</td>
                        <td className="px-6 py-4 flex justify-end items-center gap-2 whitespace-nowrap text-end text-sm font-medium">
                          {/* <button onClick={()=>handleOpenEdit(cate._id)}><Edit/></button> */}
                          <button onClick={()=>handleDelete(cate._id)}>{createloading ? "...":<Delete sx={{":hover":{color:"red",transition:"all 0.2s"}}}/>}</button>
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
       </div>
      )}
        </div>
    </div>
    </div>
   </div>
   
  )
}

export default All_Contacts