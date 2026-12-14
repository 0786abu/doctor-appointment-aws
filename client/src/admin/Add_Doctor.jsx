
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import Vecome_Doctor from '../components/Vecome_Doctor';
import { Create_Doctor } from '../components/redux/action/doctorAction';

const Add_DOctor = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user} = useSelector((state)=>state.Auth);

    // const formatDate = (date) => {
    //   if (!date) return "Not provided"
    //   return new Date(date).toLocaleDateString("en-US", {
    //     year: "numeric",
    //     month: "long",
    //     day: "numeric",
    //   })
    // }


  return (
   <div>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">   
      <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Add Doctor</h2>
       </div>
        <Vecome_Doctor style={"none"} func={Create_Doctor}/>
        </div>
    </div>
   </div>
   
  )
}

export default Add_DOctor