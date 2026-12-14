
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import { CreateAppStat, CreateCategory, CreateUsetStat, Delete_AppStat, Delete_UserStat, Fetch_AppStat, Fetch_AppStats, Fetch_Category, Fetch_UserStat, Fetch_UserStats, Update_AppStat, Update_Category, Update_userStat } from '../components/redux/action/extraAction';
import Loader from '../components/Loader';
import { Button } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Delete } from '@mui/icons-material';
import { Edit } from 'lucide-react';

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

const Appointment_Stats = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user} = useSelector((state)=>state.Auth);
    const {appointmentstats,appointmentstat,apploading,appcreateloading,deleteloading} = useSelector((state)=>state.Extra)
    const [state, setState] = useState({
      month:"",
      numOfApp:null
    });
    const [updated, setUpdated] = useState({
      month:"",
      numOfApp:Number
    });
    const [statid, setStatid] = useState("")
    const [delid, setDelid] = useState("")
    const formatDate = (date) => {
      if (!date) return "Not provided"
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }
   
    const [open, setOpen] = useState(false);
    const [edit, setEdit] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const handleOpenEdit = (id) => {
      setEdit(true)
      setStatid(id)
    }
    const handleCloseEdit = () => {
      setEdit(false);
      setStatid("")
    }
    const dispatch = useDispatch();

    const handleSubmit = (e)=>{
        e.preventDefault();
        dispatch(CreateAppStat(state,handleClose))
    }
    const handleUupdate = (e)=>{
        e.preventDefault();
        dispatch(Update_AppStat(updated,statid,handleCloseEdit))
    }
    useEffect(()=>{
        dispatch(Fetch_AppStats())
        if(statid){
            dispatch(Fetch_AppStat(statid))
        }
    },[dispatch,statid])
    const handleDelete = (id)=>{
        setDelid(id)
        dispatch(Delete_AppStat(id))
    }

    useEffect(()=>{
        if(statid){
            setUpdated({
                month:appointmentstat?.month,
                numOfApp:appointmentstat?.numOfApp
            })
        }
},[appointmentstat,statid])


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
            Create user state
          </Typography>
          <form action="" className='mt-6 space-y-2.5' onSubmit={handleSubmit}>
              <div>
              <label className='text-base font-sans font-[600] mb-2'>Enter Month</label>
              <input type="text" value={state.month} onChange={(e)=>setState({...state, month:e.target.value})} className=' w-full h-10 rounded-sm p-1 border border-gray-400 outline-none' placeholder='Enter month name shortly' />
              </div>
              <div>
              <label className='text-base font-sans font-[600] mb-2'>Total users</label>
              <input type="number" value={state.numOfApp} onChange={(e)=>setState({...state, numOfApp:e.target.value})} className=' w-full h-10 rounded-sm p-1 border border-gray-400 outline-none' placeholder='Enter total registered users' />
              </div>
<button type='submit' className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  {appcreateloading ? (
      <>
        Add Category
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
    ) : (
      "Add Category"
    )}
                  </button>
             
          </form>
        </Box>
      </Modal>
     <Modal
        open={edit}
        onClose={handleCloseEdit}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Update user stat
          </Typography>
          <form action="" className='mt-6 space-y-2.5' onSubmit={handleUupdate}>
              <div>
              <label className='text-base font-sans font-[600] mb-2'>Enter Month</label>
              <input type="text" value={updated.month} onChange={(e)=>setUpdated({...updated, month:e.target.value})} className=' w-full h-10 rounded-sm p-1 border border-gray-400 outline-none' placeholder='Enter month name shortly' />
              </div>
              <div>
              <label className='text-base font-sans font-[600] mb-2'>Total users</label>
              <input type="number" value={updated.numOfApp} onChange={(e)=>setUpdated({...updated, numOfApp:e.target.value})}className=' w-full h-10 rounded-sm p-1 border border-gray-400 outline-none' placeholder='Enter total registered users' />
              </div>
<button type='submit' className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  {appcreateloading ? (
      <>
        Update Stat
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
    ) : (
      "Update Stat"
    )}
                  </button>
             
          </form>
        </Box>
      </Modal>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">       
      <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">User Stats</h2>
       </div>    
      {/* {categoryloading ? (<Loader vh={60}/>): categories?.length===0 ? (
        <div className=' flex justify-center items-center h-[60vh]'>
            <h2 className="text-4xl font-sans font-extrabold">No categories found</h2>
        </div>
      ):( */}
         <div className="flex flex-col m-2">
            <div className=' text-end mb-2'>
                <Button variant='contained' sx={{background:"black"}} onClick={handleOpen}>Add Stat</Button>
            </div>
         {apploading ? (<Loader vh={60}/>):(
            <div className="m-1.5 overflow-x-auto border border-gray-200">
            <div className="p-1.5 min-w-full inline-block align-middle">
              <div className=" rounded-lg divide-y divide-gray-200">
            
                <div className="overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">CreatedBy</th>
                        <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">No. Appointments</th>
                        <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Month</th>
                        <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">CreatedAt</th>
                        <th scope="col" className="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                     {appointmentstats?.map((cate)=>{
                       return (
                         <tr key={cate._id}>
                         <td className="px-6 flex items-center gap-2 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                         <img src={cate.createdBy.profile} className='w-12 h-12 rounded-full object-cover' alt={cate.createdBy.name} /> 
                         <div>
                             <p className="text-sm font-sans">{cate.createdBy.name}</p>
                             <p className="text-sm font-sans">{cate.createdBy.email}</p>
                         </div>
                         </td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{cate.numOfApp}</td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{cate.month}</td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{formatDate(cate.createdAt)}</td>
                         <td className="px-6 py-4 flex justify-end items-center gap-2 whitespace-nowrap text-end text-sm font-medium">
                           <button onClick={()=>handleOpenEdit(cate._id)}><Edit/></button>
                           <button onClick={()=>handleDelete(cate._id)}>{deleteloading & delid===cate._id ? "...":<Delete/>}</button>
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
         )}
       </div>
      {/* )} */}
        </div>
    </div>
   </div>
   
  )
}

export default Appointment_Stats