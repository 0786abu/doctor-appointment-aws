
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Admin_fetch_Doctors } from '../components/redux/action/doctorAction';
import Loader from '../components/Loader';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';


const AllDoctors = () => {
    const [side, setSide] = useState(false);
    const {user} = useSelector((state)=>state.Auth);
    const {doctors,doctorloading} = useSelector((state)=>state.Doctor);
    const dispatch = useDispatch();
    const [type, setType] = useState("");
    const [name, setName] = useState("");
    const [isLaunched, setIsLaunched] = useState()
    const [featured, setFeatured] = useState()

    useEffect(()=>{
        dispatch(Admin_fetch_Doctors(type,name,isLaunched,featured))
    },[dispatch,type,name,isLaunched,featured])

    const clearFilter = ()=>{
        setName("");
        setType("");
        setIsLaunched("");
        setFeatured("")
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
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Doctors</h2>
       </div>
       <h2 className=' text-center my-6 text-xl md:text-2xl lg:text-3xl font-sans font-extrabold'>Results({doctors?.length})</h2>
       <div className='px-4 flex max-[820px]:flex-col w-full items-center gap-4'>
        <select value={type} onChange={(e)=>setType(e.target.value)} className=' border border-gray-200 rounded-md shadow-sm p-1 font-sans'>
            <option value="">Type</option>
            {["Cardiology", "Orthopedics", "Neurologist", "Pediatrics", "Psychiatry", "Endocrinology", "Dermatologist", "Physicians"].map((t,index)=>{
                return <option value={t} key={index}>{t}</option>
            })}
        </select>
        <select value={isLaunched} onChange={(e) => {
    const value = e.target.value;
    setIsLaunched(value === "true" ? true : value === "false" ? false : "");
  }}
   className=' border border-gray-200 rounded-md shadow-sm p-1 font-sans'>
            <option value="">Lanched</option>
            {["true", "false"].map((t,index)=>{
                return <option value={t} key={index}>{t}</option>
            })}
        </select>
        <select value={featured} onChange={(e) => {
    const value = e.target.value;
    setFeatured(value === "true" ? true : value === "false" ? false : "");
  }}
   className=' border border-gray-200 rounded-md shadow-sm p-1 font-sans'>
            <option value="">Featured</option>
            {["true", "false"].map((t,index)=>{
                return <option value={t} key={index}>{t}</option>
            })}
        </select>
        <div>
            {/* <label htmlFor="" className=' text-base md:text-lg font-sans font-[600]'>Search : </label> */}
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className=' border-b-2 border-gray-200 lg:w-[400px] md:w-[300px] w-full p-2 ml-4 outline-none' placeholder='Search by name' />
        </div>
        <div>
            <Button variant='contained' onClick={clearFilter}>Clear</Button>
        </div>
       </div>
 <div className=' w-full'>
 {doctorloading ? (<Loader vh={80}/>): doctors?.length === 0 ? (<div className=' flex justify-center items-center min-h-[60vh]'>
         <h2 className="text-xl font-semibold text-center text-gray-400">No Doctors found.</h2>

      </div>): (
         <div className="recent-proerties">
         <div className="wrapper">
      <div className="font-[sans-serif] overflow-x-auto m-4 border border-gray-200 rounded-xl shadow-lg">
 <table className="min-w-full bg-white">
   <thead className="whitespace-nowrap border-b border-gray-400">
     <tr>
       <th className="p-4 text-left text-sm font-semibold text-black">
         Doctor
       </th>
       <th className="p-4 text-left text-sm font-semibold text-black">
        Type
       </th>
       <th className="p-4 text-left text-sm font-semibold text-black">
       Experience
       </th>
       <th className="p-4 text-left text-sm font-semibold text-black">
         isAvailable
       </th>
       <th className="p-4 text-left text-sm font-semibold text-black">
         Detail
       </th>
     </tr>
   </thead>
   <tbody className="whitespace-nowrap">
     {doctors?.map((item,index)=>{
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
           <img src={item.profile} className="w-9 h-9 rounded-full shrink-0" />
           <div className="ml-4">
             <p className="text-sm text-black">{item.name}</p>
             <p className="text-xs text-gray-500 mt-0.5">{item.email}</p>
           </div>
         </div>
       </td>
       <td className="p-4 space-y-2">
        {item.type}
       </td>
       <td className={`p-4`}>
        {item.experience} Years
       </td>
       <td className={`p-4 ${item.available===true ? "text-green-500" : "text-red-500"}`}>
       {item.available===true ? "Available" : "Not Available"}
       </td>
       <td className="p-4">
         <Link to={`/admin-dashboard-doctor/${item._id}`}><span className=' text-cyan-400 hover:underline'>See More</span></Link>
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

export default AllDoctors