
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from './Doctor_SideBar';
import Dashboard_Navbar from './Dashboard_Navbar';
import { DoctorAppointments, DoctorCancelAppointment, DoctorCompeletdAppointment, DoctorDeleteAppointment } from '../components/redux/action/appointmentAction';
import Loader from '../components/Loader';
import { Block, Cancel, CheckCircle } from '@mui/icons-material';
import { Button, Tooltip } from '@mui/material';

const Appointment_Requests = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user} = useSelector((state)=>state.Auth);
    const {appointments,appointmentloading,cancelloading,deleteloading,completeloading} = useSelector((state)=>state.Appointment);
    const dispatch = useDispatch();
    const [itemId, setItemId] = useState("");
    const handleCancel = (id)=>{
      setItemId(id)
      dispatch(DoctorCancelAppointment(id))
    }
    const handleDelete = (id)=>{
      setItemId(id)
      dispatch(DoctorDeleteAppointment(id))
    }
    const handleComplete = (id)=>{
      setItemId(id)
      dispatch(DoctorCompeletdAppointment(id))
    }

    useEffect(()=>{
        dispatch(DoctorAppointments())
    },[dispatch])
  return (
   <div>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
    <div className="dashboard-side min-h-screen ">    
    <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Appointment Requests</h2>
       </div>
       
 <div className=' w-full'>
 {appointmentloading ? (<Loader vh={80}/>): appointments?.length === 0 ? (<div className=' flex justify-center items-center min-h-screen'>
         <h2 className="text-xl font-semibold text-center text-gray-400">No appointment requests found.</h2>

      </div>): (
         <div className="recent-proerties">
         <div className="wrapper">
      <div className="font-[sans-serif] overflow-x-auto m-4 border border-gray-200 rounded-xl shadow-lg">
 <table className="min-w-full bg-white">
   <thead className="whitespace-nowrap border-b border-gray-400">
     <tr>
       {/* <th className="p-4 text-left text-sm font-semibold text-black">
         Doctor Info
       </th> */}
       <th className="p-4 text-left text-sm font-semibold text-black">
         Patient Info
       </th>
       <th className="p-4 text-left text-sm font-semibold text-black">
        Time Info
       </th>
       <th className="p-4 text-left text-sm font-semibold text-black">
       Amount
       </th>
       <th className="p-4 text-left text-sm font-semibold text-black">
         Payment
       </th>
       <th className="p-4 text-left text-sm font-semibold text-black">
         Actions
       </th>
     </tr>
   </thead>
   <tbody className="whitespace-nowrap">
     {appointments?.slice(0,6).map((item,index)=>{
       return (
         <tr className="" key={index}>
       {/* <td className="p-4 text-sm">
         <div className="flex items-center cursor-pointer w-max">
           <img src={item.doctorInfo.profile} className="w-12 h-12 rounded-full shrink-0" />
           <div className="ml-4">
             <p className="text-sm text-black">{item.doctorInfo.doctorName}</p>
             <p className="text-xs text-gray-500 mt-0.5">{item.doctorInfo.doctorEmail}</p>
           </div>
         </div>
       </td> */}
       <td className="p-4 text-sm">
         <div className="flex items-center cursor-pointer w-max relative">
          {item.deletedBy.patient && (
            <div className="absolute top-[50%] -translate-y-[50%] left-20 rotate-45">
            <p className=' px-4 py-2 border border-red-400 text-red-500 text-lg font-bold font-sans'>Patient Del App</p>
          </div>
          )}
           <img src={item.patientInfo.profile} className="w-9 h-9 rounded-full shrink-0" />
           <div className="ml-4">
             <p className="text-sm text-black">{item.patientInfo.patientName}</p>
             <p className="text-xs text-gray-500 mt-0.5">{item.patientInfo.patientEmail}</p>
           </div>
         </div>
       </td>
       <td className="p-4 space-y-2">
         <div className=' flex items-center gap-2'>
         <span className=' font-sans font-bold'>Day: </span> <span>{item.appointmentDate}</span>
         </div>
         <div className=' flex items-center gap-2'>
         <span className=' font-sans font-bold'>Time: </span> <span>{item.appointmentTime}</span>
         </div>
         <div className=' flex items-center gap-2'>
         <span className=' font-sans font-bold'>Date: </span> <span>{item.date}</span>
         </div>
       </td>
       <td className={`p-4`}>
       ${item.amount} 
       </td>
       <td className={`p-4 text-green-500`}>
       {item.paymentInfo===true ? "Online":"Cash"} 
       </td>
       <td className="p-4">
         <div className=' flex items-center gap-2'>
         {item.isCanceled===false && item.isCompleted === false ? (
          <div className=' flex items-center gap-2'>
            <span onClick={()=>handleComplete(item._id)}>
            {(item._id === itemId && completeloading) ? (
              "..."
            ):(
              <Tooltip title="Complete" placement="top">
              <CheckCircle sx={{color:"green"}}/>
            </Tooltip>
            )}
          </span>
          <span onClick={()=>handleCancel(item._id)}>
         {(item._id === itemId && cancelloading) ? (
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
          <Tooltip title="Cancel" placement="top">
          <Block sx={{color:"orange"}}/>
        </Tooltip>
         ) }
          </span>
          </div>
         ):(
          <div>
            {item.isCanceled && (<Button disabled variant='contained'>Canceled</Button>)}
            {item.isCompleted && (<Button disabled variant='contained'>Completed</Button>)}
          </div>
         )}
          <span onClick={()=>handleDelete(item._id)}>
          {(item._id === itemId && deleteloading) ? (
             "..."
          ):(
            <Tooltip title="Delete" placement="top">
           <Cancel sx={{color:"red"}}/>
          </Tooltip>
          )}
          </span>
         </div>
       </td>
     </tr>
   
       )
     })}
   </tbody>
 </table>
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

export default Appointment_Requests