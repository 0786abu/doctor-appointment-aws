
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import { Change_Featured, Fetch_Doctor_Detail, Launch_Doctor } from '../components/redux/action/doctorAction';
import { useParams } from 'react-router-dom';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import MetricsDashboard from '../doctor_dashboard/Dashboard_Stats';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Starr from '../components/Starr';
import { ArrowOutward } from '@mui/icons-material';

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
const Admin_Doctor_Detail = () => {
    const {id} = useParams();
    const [side, setSide] = useState(false);
    const {user} = useSelector((state)=>state.Auth);
    const {doctor,doctorloading,createloading,launchloading} = useSelector((state)=>state.Doctor);
    const dispatch = useDispatch();
    const [message, setMessage] = useState("")


    useEffect(()=>{
        dispatch(Fetch_Doctor_Detail(id))
    },[dispatch,id])
    const [open, setOpen] = useState(false);
    const handleOpen = (comment) => {
      setMessage(comment);
      setOpen(true);
    }
    const handleClose = () => setOpen(false);

    const formatDate = (date) => {
        if (!date) return "Not provided"
        return new Date(date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      }
      const handleUpdateFeatured = ()=>{
        dispatch(Change_Featured(doctor?._id))
      }
      const handleLaunch = ()=>{
        dispatch(Launch_Doctor(doctor?._id))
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
        <Typography id="modal-modal-title" variant="h6" component="h2">
          Message
        </Typography>
        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          {message}
        </Typography>
      </Box>
    </Modal>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">       
      <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Doctor Detail</h2>
       </div>   

       <div className="wrapper">
        <div className="stats">
            <MetricsDashboard user={doctor} docloading={doctorloading}/>
        </div>
       </div>
       <div className=' px-2'>
       <div className="doctorr relative w-full overflow-hidden md:w-[80%] mx-auto mt-10 mb-20 border border-gray-200 rounded-lg p-2 md:p-4">
        <div className="absolute top-8 -right-12 rotate-45">
          <p className={`px-12 py-2 rounded-sm  text-white ${doctor?.isLaunched===true ? "bg-green-500":"bg-red-500"}`}>{doctor?.isLaunched===true ? "Yes Lanched":"Not Launched"}</p>
        </div>
        <div className=' flex items-center gap-2'>
            <img src={doctor?.profile} className=' w-20 h-20 rounded-full object-cover' alt="" />
            <div>
                <p className=' text-sm font-sans font-[350]'>{doctor?.name}</p>
                <p className=' text-sm font-sans font-[350]'>{doctor?.email}</p>
            </div>
        </div>
        <div className=' mt-4'>
            <ul className=' space-y-2'>
                <li className=' font-bold'>Experience: <span className=' text-sm font-sans font-[350]'>{doctor?.experience} Years</span></li>
                <li className=' font-bold'>Fee Charged: <span className=' text-sm font-sans font-[350]'>${doctor?.fees}</span></li>
                <li className=' font-bold'>Degree: <span className=' text-sm font-sans font-[350]'>{doctor?.degree}</span></li>
                <li className=' font-bold'>DoctorType: <span className=' text-sm font-sans font-[350]'>{doctor?.type}</span></li>
                <li className=' font-bold'>Speciality: <span className=' text-sm font-sans font-[350]'>{doctor?.speciality}</span></li>
                <li className=' font-bold'>Phone: <span className=' text-sm font-sans font-[350]'>{doctor?.phone}</span></li>
                <li className=' font-bold'>City: <span className=' text-sm font-sans font-[350]'>{doctor?.city}</span></li>
                <li className=' font-bold'>Address: <span className=' text-sm font-sans font-[350]'>{doctor?.address}</span></li>
                <li className=' font-bold'>About: <span className=' text-sm font-sans font-[350]'>{doctor?.about}</span></li>
                <li className=' font-bold'>isFeatured: <Button variant='contained' onClick={handleUpdateFeatured} sx={{fontSize:"12px",backgroundColor: doctor?.featured === true ? 'green' : 'red'}}>{createloading ? (<span className={`text-white`}>{doctor?.featured===true ? "Featured":"Not Featured"}...</span>):(<span className={`text-white`}>{doctor?.featured===true ? "Featured":"Not Featured"}</span>)}</Button></li>
                <li className=' font-bold'>isLaunched: <Button onClick={handleLaunch} variant='contained' sx={{fontSize:"12px",backgroundColor: doctor?.isLaunched === true ? 'green' : 'red'}}>{launchloading ? (<span className={`text-white`}>{doctor?.isLaunched===true ? "Launched":"Not Launched"}...</span>):(<span className={`text-white`}>{doctor?.isLaunched===true ? "Launched":"Not Launched"}</span>)}</Button></li>
                <li className=' font-bold'>isAvailable: <span className={`${doctor?.available===true ? "text-green-500":"text-red-500"}`}>{doctor?.available===true ? "Available":"Not Available"}</span></li>
                {doctor?.resume && (
                  <li className=' font-bold'><a href={doctor?.resume} target='_blank'><Button variant='contained' sx={{fontSize:"12px",fontWeight:"bold"}}>View Resume <ArrowOutward sx={{fontSize:"18px"}}/></Button></a></li>
                )}
            </ul>
        </div>
        <h2 className=' text-xl md:text-2xl lg:text-3xl font-sans font-bold text-center my-4'>Reviews({doctor?.numOfReviews})</h2>
        <div>
        {doctor?.reviews?.length===0 ? (<div className=' flex justify-center items-center h-20'>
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
             {doctor?.reviews?.map((review,index)=>{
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
        </div>
       </div>
       </div>
        </div>
    </div>
   </div>
   
  )
}

export default Admin_Doctor_Detail