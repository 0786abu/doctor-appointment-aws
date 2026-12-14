
import DashboardIcon from '@mui/icons-material/Dashboard';
import { useState } from "react";
import { Link } from "react-router-dom";
import { Fence, HandCoins, Settings, User } from 'lucide-react';
import { AccountBox, LogoutOutlined, Report, Reviews } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut } from '../components/redux/action/authAction';
// import { LogoutUser } from '../redux/action/userAction';



const Doctor_Side_Bar = ({ side }) => {
    const [isactive, setIsactive] = useState(0)
    const [isopentoggle, setIsopentoggle] = useState(false)
    const {createloading,user} = useSelector((state)=>state.Auth)
    const dispatch = useDispatch();
    const isopen = (ind)=>{
        setIsactive(ind)
        setIsopentoggle(!isopentoggle)
    }

    const handleLogout = ()=>{
      dispatch(LogOut())
    }
  return (
    <div>
        <div id="sidebar-wrapper" className={`${side ? "open":""} bg-black`}>
            <div className="sidebar hover:overflow-y-auto h-full scrollbar-hide scrollbar-thin scrollbar-track-transparent scrollbar-thumb-blue-500 hover:scrollbar-thumb-blue-700">
            <ul className=" px-2 py-6 text-white">
              {user?.role==="admin" ? (
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4`} onClick={()=>isopen(0)}>
                <Link to='/admin-dashboard'>
                <div className=" flex justify-center space-x-2">
                      <DashboardIcon/> <p className=" cursor-pointer">DashBoard</p>
                  </div>
                </Link>
              </li>
              ):(
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4`} onClick={()=>isopen(0)}>
                <Link to='/doctor-dashboard'>
                <div className=" flex justify-center space-x-2">
                      <DashboardIcon/> <p className=" cursor-pointer">DashBoard</p>
                  </div>
                </Link>
              </li>
              )}
                
                {user?.role==="doctor" && (
                  <>
                  <li id="cc" className={`flex justify-between p-2 rounded-lg my-4`} onClick={()=>isopen(1)}>
                  <Link to='/doctor-profile'> 
                  <div className=" flex justify-center space-x-2">
                        <AccountBox/> <p className=" cursor-pointer">Profile</p>
                    </div>
                  </Link>
                </li>
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===4 ? "activ" : ""}`} onClick={()=>isopen(4)}>
                  <Link to='/doctor-appointments'>
                  <div className=" flex justify-center space-x-2">
                        <HandCoins/> <p className=" cursor-pointer">Appointments</p>
                    </div>
                  </Link>
                </li>
                <li className=" my-4">
                   <div id="cc" className={`flex justify-between p-2 rounded-lg`} onClick={()=>isopen(5)}>
                   <div className=" flex justify-center  space-x-2">
                        <Settings/> <p className=" cursor-pointer">Setting</p>
                    </div>
                    <div className="arrow">
                        {/* {isopentoggle && isactive===1 ? <KeyboardArrowDownIcon/> : <KeyboardArrowRightIcon/>} */}
                        
                        <i className={ `fa-solid fa-chevron-up ${isopentoggle&&isactive===5 ? " rotate-180 duration-300":"rotate-90 duration-500"}`}></i>
                    </div>
                   </div>
                    <div className={`submenu-wrapper ${isactive===5 && isopentoggle===true ? "colaps":"colapsd"}`}>
                        <ul className="submenu text-start pl-8 border-l-2 mt-2">
                        <li className="my-2"><Link to="/change-password">Change Password</Link></li>
                        </ul>
                    </div>
                </li>
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===6 ? "activ" : ""}`} onClick={()=>isopen(6)}>
                  <Link to='/customer-reviews'>
                  <div className=" flex items-center space-x-2">
                        <p><Reviews/></p> <p className=" cursor-pointer">Customer reviews</p>
                    </div>
                        </Link>
                </li>
                </>
                )}
                {user?.role==="admin" && (
                  <>
                  <li className=" my-4">
                    <div id="cc" className={`flex justify-between p-2 rounded-lg`} onClick={()=>isopen(2)}>
                    <div className=" flex justify-center  space-x-2">
                         <Fence/> <p className=" cursor-pointer">Doctor</p>
                     </div>
                     <div className="arrow">
                         
                         <i className={ `fa-solid fa-chevron-up ${isopentoggle&&isactive===2 ? " rotate-180 duration-300":"rotate-90 duration-500"}`}></i>
                     </div>
                    </div>
                     <div className={`submenu-wrapper ${isactive===2 && isopentoggle===true ? "colaps":"colapsd"}`}>
                         <ul className="submenu text-start pl-8 border-l-2 mt-2">
                         <li className="my-2"><Link to="/admin-dashboard-alldoctors">Doctors</Link></li>
                         {/* <li className="my-2"><Link to="/admin-dashboard-myproperties">My Properties</Link></li> */}
                         <li className="my-2"><Link to="/admin-dashboard-adddoctor">Add Doctor</Link></li>
                         </ul>
                     </div>
                 </li>
                 <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===4 ? "activ" : ""}`} onClick={()=>isopen(4)}>
                  <Link to='/admin-dashboard-appointments'>
                  <div className=" flex justify-center space-x-2">
                        <HandCoins/> <p className=" cursor-pointer">Appointments</p>
                    </div>
                  </Link>
                </li>
                
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===8 ? "activ" : ""}`} onClick={()=>isopen(4)}>
                  <Link to='/admin-dashboard-patients'>
                  <div className=" flex justify-center space-x-2">
                        <HandCoins/> <p className=" cursor-pointer">Patients</p>
                    </div>
                  </Link>
                </li>
                <li className=" my-4">
                   <div id="cc" className={`flex justify-between p-2 rounded-lg`} onClick={()=>isopen(5)}>
                   <div className=" flex justify-center  space-x-2">
                        <Settings/> <p className=" cursor-pointer">Setting</p>
                    </div>
                    <div className="arrow">
                        {/* {isopentoggle && isactive===1 ? <KeyboardArrowDownIcon/> : <KeyboardArrowRightIcon/>} */}
                        
                        <i className={ `fa-solid fa-chevron-up ${isopentoggle&&isactive===5 ? " rotate-180 duration-300":"rotate-90 duration-500"}`}></i>
                    </div>
                   </div>
                    <div className={`submenu-wrapper ${isactive===5 && isopentoggle===true ? "colaps":"colapsd"}`}>
                        <ul className="submenu text-start pl-8 border-l-2 mt-2">
                        {/* <li className="my-2"><Link to="/change-password">Change Password</Link></li> */}
                        <li className="my-2"><Link to="/admin-change-password">Change Password</Link></li>
                        <li className="my-2"><Link to="/admin-dashboard-categories">Categories</Link></li>
                        <li className="my-2"><Link to="/admin-dashboard-userstats">User Stats</Link></li>
                        <li className="my-2"><Link to="/admin-dashboard-appstat">Appointment Stats</Link></li>
                        </ul>
                    </div>
                </li>
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===8 ? "activ" : ""}`} onClick={()=>isopen(4)}>
                  <Link to='/admin-dashboard-allcontacts'>
                  <div className=" flex justify-center space-x-2">
                        <HandCoins/> <p className=" cursor-pointer">Contacts</p>
                    </div>
                  </Link>
                </li>
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===8 ? "activ" : ""}`} onClick={()=>isopen(4)}>
                  <Link to='/admin-dashboard-reports'>
                  <div className=" flex justify-center space-x-2">
                        <Report/> <p className=" cursor-pointer">Reports</p>
                    </div>
                  </Link>
                </li>
                  </>
                )}
               
               
                
               
                <li id="cc" className={`flex justify-between p-2 rounded-lg my-4 ${isactive===6 ? "activ" : ""}`} onClick={()=>isopen(6)}>
                  <div className=" flex justify-center space-x-2" onClick={handleLogout}>
                        <LogoutOutlined/> <p className=" cursor-pointer">{createloading ? (
                            <>
                            Logout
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
                        ):"Logout"}</p>
                    </div>
                </li>

            </ul>
            </div>
        </div>
    </div>
  )
}

export default Doctor_Side_Bar