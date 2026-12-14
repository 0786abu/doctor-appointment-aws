/* eslint-disable no-unused-vars */

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import Loader from '../components/Loader';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Delete } from '@mui/icons-material';
import { AdminReportDoctor, Delete_Report, fetch_Reports } from '../components/redux/action/contactAction';
import { Edit } from 'lucide-react';
import { Link } from 'react-router-dom';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';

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

const Reports = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user} = useSelector((state)=>state.Auth);
    const {reports,reportloading,createreploading,createloading} = useSelector((state)=>state.Contact);
    const [message, setMessage] = useState("")
    const [reportedData, setReportedData] = useState("");
    const [reportedid, setReportedid] = useState("");

    const formatDate = (date) => {
      if (!date) return "Not provided"
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }

    const [open2, setOpen2] = useState(false);
    const handleOpen2 = (report) => {
        setOpen2(true);
        setReportedData(report)
    }
    const handleClose2 = () => setOpen2(false);


   
    const [open, setOpen] = useState(false);
    const handleOpen = (message) => {
        setMessage(message)
        setOpen(true);
    }
    const handleClose = () => setOpen(false);
    
    const dispatch = useDispatch();

    const handleDelete = (id)=>{
        dispatch(Delete_Report(id))
        setReportedid(id)
    }

    const handleMakeReport = ()=>{
        dispatch(AdminReportDoctor(reportedData._id,handleClose2))
    }

    useEffect(()=>{
        dispatch(fetch_Reports())
    },[dispatch])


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
          <div>
            <h2 className=' text-lg font-sans font-[350]'>{message}</h2>
          </div>
        </Box>
      </Modal>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open2}
        onClose={handleClose2}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open2}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h2">
              {reportedData.reported===false ? "Make Report":"Remove Report"}
            </Typography>
            <Button variant='contained' onClick={handleMakeReport}>{createreploading ? "Change Report...":"Change Report"}</Button>
          </Box>
        </Fade>
      </Modal>

    <div>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">       
      <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Reports</h2>
       </div>    
      {reportloading ? (<Loader vh={60}/>): reports?.length===0 ? (
        <div className=' flex justify-center items-center h-[60vh]'>
             <h2 className="text-xl font-semibold text-center text-gray-400">No Reports found.</h2>
        </div>
      ):(
         <div className="flex flex-col m-2">
         <div className="m-1.5 overflow-x-auto border border-gray-200">
           <div className="p-1.5 min-w-full inline-block align-middle">
             <div className=" rounded-lg divide-y divide-gray-200">
               <div className="overflow-hidden">
                 <table className="min-w-full divide-y divide-gray-200">
                   <thead className="bg-gray-50">
                     <tr>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">ReportedBy</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">ReportedOn</th>
                       {/* <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">phone</th> */}
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Message</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">CreatedAt</th>
                       <th scope="col" className="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase">Action</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                    {reports?.map((cate)=>{
                      return (
                        <tr key={cate._id}>
                        <td className="px-6 flex items-center gap-2 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                        <img src={cate.reportedBy.profile} className='w-12 h-12 rounded-full object-cover' alt="" />
                       <div>
                           <p className="text-sm font-sans font-[350]">{cate.reportedBy.name}</p>
                           <p className="text-sm font-sans font-[350]">{cate.reportedBy.email}</p>
                       </div>
                        </td>
                        <td className="px-6 relative py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                        {cate.reported===true && (
            <div className="absolute top-[50%] -translate-y-[50%] left-20 rotate-45">
            <p className=' px-3 py-1 border border-red-400 text-red-500 text-base font-bold font-sans'>Banned</p>
          </div>
         )}
                        <div className=' flex items-center gap-2'>
                        
                        <Link to={`/admin-dashboard-doctor/${cate.reportedOn.doctorid}`}><img src={cate.reportedOn.doctorprofile} className='w-12 h-12 rounded-full object-cover' alt="" /></Link>
                       <div>
                           <p className="text-sm font-sans font-[350]">{cate.reportedOn.doctorname}</p>
                           <p className="text-sm font-sans font-[350]">{cate.reportedOn.doctoremail}</p>
                       </div>
                        </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{cate.message.length>20 ? (<>{cate.message.slice(0,20)}... <span onClick={()=>handleOpen(cate.message)} className=' text-sm text-cyan-500 hover:underline cursor-pointer'>See More</span></>) : (cate.message)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{formatDate(cate.createdAt)}</td>
                        <td className="px-6 py-4 flex items-center gap-2 justify-end whitespace-nowrap text-sm font-medium">
                          {/* <button onClick={()=>handleOpenEdit(cate._id)}><Edit/></button> */}
                          {/* <button onClick={()=>handleDelete(cate._id)}>{reportloading ? "...":<Delete sx={{":hover":{color:"red",transition:"all 0.2s"}}}/>}</button> */}
                          <button onClick={()=>handleOpen2(cate)}><Edit/></button>
                          <button onClick={()=>handleDelete(cate._id)}>{(createloading && reportedid===cate._id) ? "...":<Delete/>}</button>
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
       </div>
      )}
        </div>
    </div>
    </div>
   </div>
   
  )
}

export default Reports