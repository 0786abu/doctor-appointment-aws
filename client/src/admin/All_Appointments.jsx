
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import { AdminDeleteAppointment, AllAppointments } from '../components/redux/action/appointmentAction';
import Loader from '../components/Loader';
import { Delete } from '@mui/icons-material';

const All_Appointments = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user} = useSelector((state)=>state.Auth);
    const {allappointments,appointmentloading,cancelloading} = useSelector((state)=>state.Appointment);
    const dispatch = useDispatch();
    const [appid, setAppid] = useState("")

    useEffect(()=>{
        dispatch(AllAppointments())
    },[dispatch])

    const handleDeleteAppointment = (id)=>{
        dispatch(AdminDeleteAppointment(id))
        setAppid(id)
    }

  return (
   <div>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">     
      <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Appointments ({allappointments?.length})</h2>
       </div>
       
 <div className=' w-full'>
 {appointmentloading ? (<Loader vh={'80'}/>): allappointments?.length === 0 ? (<div className=' flex justify-center items-center min-h-screen'>
         <h2 className="text-xl font-semibold text-center text-gray-400">No appointment requests found.</h2>

      </div>): (
         <div className="appointments">
         <div className="wrapper">
      <div className="font-[sans-serif] overflow-x-auto m-2 md:m-4 border border-gray-200 rounded-xl shadow-lg">
 <table className="min-w-full bg-white">
   <thead className="whitespace-nowrap border-b border-gray-400">
     <tr>
       {/* <th className="p-4 text-left text-sm font-semibold text-black">
         Doctor Info
       </th> */}
       <th className="p-4 text-left text-sm font-semibold text-black">
         Doctor Info
       </th>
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
     {allappointments?.map((item,index)=>{
       return (
         <tr className="" key={index}>
       <td className="p-4 text-sm">
         <div className="flex items-center relative cursor-pointer w-max">
         {item.deletedBy.doctor && (
            <div className="absolute top-[50%] -translate-y-[50%] left-20 rotate-45">
            <p className=' px-3 py-1 border border-red-400 text-red-500 text-base font-bold font-sans'>Del App</p>
          </div>
          )}
           <img src={item.doctorInfo.profile} className="w-12 h-12 rounded-full shrink-0" />
           <div className="ml-4">
             <p className="text-sm text-black">{item.doctorInfo.doctorName}</p>
             <p className="text-xs text-gray-500 mt-0.5">{item.doctorInfo.doctorEmail}</p>
           </div>
         </div>
       </td>
       <td className="p-4 text-sm">
         <div className="flex items-center cursor-pointer w-max relative">
          {item.deletedBy.patient && (
            <div className="absolute top-[50%] -translate-y-[50%] left-20 rotate-45">
            <p className=' px-3 py-1 border border-red-400 text-red-500 text-base font-bold font-sans'>Del App</p>
          </div>
          )}
           <img src={item.patientInfo.profile} className="w-9 h-9 rounded-full shrink-0" />
           <div className="ml-4">
             <p className="text-sm text-black">{item.patientInfo.patientName}</p>
             <p className="text-xs text-gray-500 mt-0.5">{item.patientInfo.patientEmail}</p>
           </div>
         </div>
       </td>
       <td className="p-4 relative space-y-2">
       {item.isCompleted && (
            <div className="absolute top-[50%] -translate-y-[50%] left-20 rotate-45">
            <p className=' px-3 py-1 border border-green-400 text-green-500 text-base font-bold font-sans'>Completed</p>
          </div>
          )}
       {item.isCanceled && (
            <div className="absolute top-[50%] -translate-y-[50%] left-20 rotate-45">
            <p className=' px-3 py-1 border border-yellow-400 text-yellow-500 text-base font-bold font-sans'>Canceled</p>
          </div>
          )}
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
       <button onClick={()=>handleDeleteAppointment(item._id)}>{(cancelloading && appid===item._id) ? ("..."
       ):(
        <Delete/>
       )}</button>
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

export default All_Appointments