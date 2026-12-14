
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Dashboard_Navbar from './Dashboard_Navbar';
import { Fetch_Doctor_Profile, Update_Password } from '../components/redux/action/doctorAction';
import { Button } from '@mui/material';
import Doctor_Side_Bar from './Doctor_SideBar';
const Change_Password = () => {
    const [side, setSide] = useState(false);
    const {doctorProfile,updateloading} = useSelector((state)=>state.Doctor);
    const dispatch = useDispatch();
    const [change, setChange] = useState({
        oldPassword:"",
        newPassword:"",
        confirmPassword:""
    })

    useEffect(()=>{
      dispatch(Fetch_Doctor_Profile())
    },[dispatch])

    const handleSubmit = (e)=>{
        e.preventDefault();
        dispatch(Update_Password(change))
    }


  return (
   <div>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={doctorProfile}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={doctorProfile}/>
      <div className="dashboard-side min-h-screen ">   
        <h2 className=' text-2xl font-sans font-black my-10 text-center'>Change Password</h2>
        <div>
       <div className="max-w-4xl max-sm:max-w-lg mx-auto p-6 mt-6">
  <form onSubmit={handleSubmit}>
    <div className="grid grid-cols-1 gap-8">
      <div>
        <label className="text-slate-800 text-sm font-medium mb-2 block">Current Password</label>
        <input name="oldPassword" value={change.oldPassword} onChange={(e)=>setChange({...change, oldPassword:e.target.value})} type="password" className="bg-slate-100 w-full text-slate-800 text-sm px-4 py-3 rounded focus:bg-transparent outline-blue-500 transition-all" placeholder="Enter current password" />
      </div>
      <div>
        <label className="text-slate-800 text-sm font-medium mb-2 block">New Password</label>
        <input name="newPassword" value={change.newPassword} onChange={(e)=>setChange({...change, newPassword:e.target.value})}  type="password" className="bg-slate-100 w-full text-slate-800 text-sm px-4 py-3 rounded focus:bg-transparent outline-blue-500 transition-all" placeholder="Enter old password" />
      </div>
      <div>
        <label className="text-slate-800 text-sm font-medium mb-2 block">Confirm Password</label>
        <input name="confirmPassword" value={change.confirmPassword} onChange={(e)=>setChange({...change, confirmPassword:e.target.value})}  type="password" className="bg-slate-100 w-full text-slate-800 text-sm px-4 py-3 rounded focus:bg-transparent outline-blue-500 transition-all" placeholder="Enter confirm password" />
      </div>
    </div>
    <div className="mt-12 text-center">
      <Button variant='contained' type="submit" disabled={updateloading}>
      {updateloading ? (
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
          d="M12 22c5.421 0 10-4.579 10-10h-2c0 4.337-3.663 8-8 8s-8-3.663-8-8c0-4.336 3.663-8 8-8V2C6.579 2 2 6.58 2 12c0 5.421 4.57910 10 10z"
          data-original="#000000"
          />
      </svg>
       </>
      ):"Update"}
      </Button>
    </div>
  </form>
</div>

        </div>
        </div>
    </div>
   </div>
   
  )
}

export default Change_Password