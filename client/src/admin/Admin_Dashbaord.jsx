
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AdminMetrices from './Stats_Admin';
import Chart1 from './Chart1';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import { Fetch_UserStats, FinanceData } from '../components/redux/action/extraAction';

const Admin_Dashboard = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user} = useSelector((state)=>state.Auth);
    const {userstats,statloading,financeloading,finance} = useSelector((state)=>state.Extra);

    // const formatDate = (date) => {
    //   if (!date) return "Not provided"
    //   return new Date(date).toLocaleDateString("en-US", {
    //     year: "numeric",
    //     month: "long",
    //     day: "numeric",
    //   })
    // }

    const stats = userstats?.map((item)=>item.numOfUsers)
    const months = userstats?.map((item)=>item.month)
    const detail = userstats[0]?.detail
    const name = userstats[0]?.name
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(Fetch_UserStats())
        dispatch(FinanceData())
    },[dispatch])


  return (
   <div>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">       
        <div className="wrapperr">
            <AdminMetrices finance={finance} loading={financeloading}/>
            <div className='px-2 sm:px-4'>
              <Chart1 stats={stats} months={months} detail={detail} name={name} loading={statloading}/>
            </div>
        </div>     
        </div>
    </div>
   </div>
   
  )
}

export default Admin_Dashboard