
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from './Doctor_SideBar';
import Dashboard_Navbar from './Dashboard_Navbar';
import MetricsDashboard from './Dashboard_Stats';
import { Fetch_Doctor_Profile } from '../components/redux/action/doctorAction';
import Starr from '../components/Starr';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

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

const Doctor_Dashboard = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {doctorProfile,doctorloading} = useSelector((state)=>state.Doctor);
    const dispatch = useDispatch();
    const [message, setMessage] = useState()

    useEffect(()=>{
      dispatch(Fetch_Doctor_Profile())
    },[dispatch])

    const formatDate = (date) => {
      if (!date) return "Not provided"
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }
    const [open, setOpen] = useState(false);
  const handleOpen = (comment) => {
    setMessage(comment);
    setOpen(true);
  }
  const handleClose = () => setOpen(false);


  return (
   <div>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={doctorProfile}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={doctorProfile}/>
      <div className="dashboard-side min-h-screen ">    
        <div className="m-2 border border-gray-200 rounded-lg">
        <MetricsDashboard user={doctorProfile} docloading={doctorloading}/>    
        </div>     
        <div className="wrapperr">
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
    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
      {message}
    </Typography>
  </Box>
</Modal>
          <div className=' mt-10 mb-4 text-center'>
          <h2 className=' text-xl md:text-2xl font-sans font-bold'>Customer Reviews ({doctorProfile?.numOfReviews})</h2>
          <Starr stars={doctorProfile?.rating}/> <span className=' text-sm font-sans'>({doctorProfile?.rating})</span>
          </div>
       {doctorProfile?.reviews?.length===0 ? (<div className=' flex justify-center items-center h-40'>
        <h2 className=' text-2xl font-sans font-bold'>No Reviews Available</h2>
       </div>
      ):(
         <div className="overflow-x-auto m-2 rounded-md shadow-md">
         <table className="min-w-full divide-y divide-gray-200">
           <thead className="bg-black whitespace-nowrap">
             <tr>
               <th className="px-4 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                 User
               </th>
               <th className="px-4 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                 Rating
               </th>
               <th className="px-4 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                 Message
               </th>
               <th className="px-4 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                 Joined At
               </th>
               {/* <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
                 Actions
               </th> */}
             </tr>
           </thead>
           <tbody className="bg-white divide-y divide-gray-200 whitespace-nowrap">
             {doctorProfile?.reviews?.slice(0,5).map((review,index)=>{
               return(
                 <tr key={index}>
               <td className="px-4 py-4 text-sm text-slate-900 font-medium">
                 <div className=' flex items-center gap-2'>
                   <img src={review.profile} className=' h-12 w-12 rounded-full object-cover' alt="" />
                   <div>
                     <p className=' text-gray-600 font-sans font-[350]'>{review.name}</p>
                     <p className=' text-gray-600 font-sans font-[350]'>{review.email}</p>
                   </div>
                 </div>
               </td>
               <td className="px-4 py-4 text-sm text-slate-600 font-medium">
                 <Starr stars={review.rating}/>
               </td>
               <td className="px-4 py-4 text-sm text-slate-600 font-medium">
                 {review.comment.slice(0,20)}... <span onClick={()=>handleOpen(review.comment)} className=' text-cyan-500 hover:underline cursor-pointer'>See</span>
               </td>
               <td className="px-4 py-4 text-sm text-slate-600 font-medium">
                 {formatDate(review.date)}
               </td>
               {/* <td className="px-4 py-4 text-sm">
                 <button className="text-blue-600 font-medium mr-4">Edit</button>
                 <button className="text-red-600 font-medium">Delete</button>
               </td> */}
             </tr>
               )
             })}
           </tbody>
         </table>
       </div>
       )}

      {doctorProfile?.reviews?.length>5 &&(
        <div className="text-center mt-4">
        <Button variant='contained'>See all</Button>
      </div>
      )}
  
        </div>     
        </div>
    </div>
   </div>
   
  )
}

export default Doctor_Dashboard