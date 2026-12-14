

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from './Doctor_SideBar';
import Dashboard_Navbar from './Dashboard_Navbar';
import { Calendar, Mail, Phone, MapPin, Edit, Check, AlertCircle, Calendar1 } from "lucide-react"
import { CardMembership } from '@mui/icons-material';
import Test from "../components/Test"
import { Change_Availability, Fetch_Doctor_Profile, ResendEmailDoctorAgain, VerifyEmailAgain } from '../components/redux/action/doctorAction';
import { Button } from '@mui/material';4
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Doctor_Verify from '../components/screen/Doctor_Verify';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const Doctor_Profile = () => {
    const [side, setSide] = useState(false); // Sidebar state
      const {createloading} = useSelector((state)=>state.Auth);
      const {doctorProfile,updateloading,resendloading} = useSelector((state)=>state.Doctor);
      const dispatch = useDispatch();
      const [open, setOpen] = useState(false);
      const handleOpen = () => setOpen(true);
      const handleClose = () => setOpen(false);
    
      const [isEditing, setIsEditing] = useState(false)
      const again = JSON.parse(localStorage.getItem("success"));
    
      const formatDate = (date) => {
        if (!date) return "Not provided"
        return new Date(date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      }
      
      const handleEdit = () => {
        setIsEditing(true)
      }

      useEffect(()=>{
        dispatch(Fetch_Doctor_Profile())
      },[dispatch])

      const handleChange = ()=>{
        dispatch(Change_Availability())
      }

      const handleSendMail = ()=>{
        dispatch(ResendEmailDoctorAgain(doctorProfile?.email))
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
            Click to Send Mail
          </Typography>
         {again==="ready" ? (
         <Doctor_Verify style={"None"} func={VerifyEmailAgain} close={handleClose}/>
         ):(
          <div>
          <input type="email" value={doctorProfile?.email} disabled className=' h-11 w-full outline-none rounded-sm border border-gray-200 p-1 mb-2' name="email" id="" />
          <Button variant='contained' onClick={handleSendMail}>{resendloading ? "Send Email...":"Send Email"}</Button>
          </div>
         )}
        </Box>
      </Modal>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={doctorProfile}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={doctorProfile}/>
      <div className="dashboard-side min-h-screen ">    
          
      <div>
          <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8 ">
        
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 md:p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-white p-1">
                  <img
                    src={doctorProfile?.profile || "/placeholder.svg"}
                    alt={doctorProfile?.name}
                    width={128}
                    height={128}
                    className="rounded-full object-cover"
                  />
                </div>
               
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-2xl md:text-3xl font-bold">{doctorProfile?.name}</h1>
                <div className="flex items-center justify-center md:justify-start mt-2">
                  <span className="bg-blue-700 px-3 py-1 rounded-full text-xs font-medium capitalize">
                    {doctorProfile?.role}
                  </span>
                  <span className={` ml-2 px-4 rounded-full ${doctorProfile?.available===true ? "bg-green-600" : "bg-red-600"}`}>{doctorProfile?.available===true ? "Available":"un available"}</span>
                </div>
                <p className="text-blue-100 mt-2">Member since {formatDate(doctorProfile?.createdAt)}</p>
               
              </div>
              
              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="md:ml-auto flex items-center bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition-colors"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
  
          {/* Profile Content */}
          <div className="p-6">
            {isEditing ? (
             <Test doctorProfile={doctorProfile} loading={createloading} setIsEditing={setIsEditing}/>
            ) : (
              <div className="space-y-8">
                <section>
                 <div className=' flex justify-between items-center border-b pb-2'>
                 <h2 className="text-xl font-bold text-gray-800">Account Information</h2>
                  <div className="flex items-start">
                      {/* <Calendar className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" /> */}
                      <div>
                        <Button variant='contained' sx={{background:doctorProfile?.isLaunched===true ? "green":"red"}}>{doctorProfile?.isLaunched===false ? "Not Confirmed":"Confirmed"}</Button>
                      </div>
                    </div>
                 </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Email Address</p>
                        <p className="font-medium">{doctorProfile?.email}</p>
                      </div>
                    </div>
  
                    <div className="flex items-start">
                      <Calendar className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Member Since</p>
                        <p className="font-medium">{formatDate(doctorProfile?.createdAt)}</p>
                      </div>
                    </div>
                    <div className=' space-x-2 flex items-center '>
                    
                 {updateloading ? (<span>... </span>):( <input type="checkbox" onClick={handleChange} disabled={updateloading} checked={doctorProfile?.available} className=' w-4 h-4 ' />)}
                  <label htmlFor="">{doctorProfile?.available===true ? "Available":"Un available"}</label>
                </div>
                
                  </div>
                </section>
                {/* Personal Information */}
                <section>
                  <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Personal Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
  
                    <div className="flex items-start">
                      <CardMembership className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Doctor Type</p>
                        <p className="font-medium">{doctorProfile?.type || "Not provided"}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <CardMembership className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Degree</p>
                        <p className="font-medium">{doctorProfile?.degree || "Not provided"}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <CardMembership className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Speciality</p>
                        <p className="font-medium">{doctorProfile?.speciality || "Not provided"}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <CardMembership className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Experience</p>
                        <p className="font-medium">{doctorProfile?.experience || "Not provided"} Years</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Phone Number</p>
                        <p className="font-medium">{doctorProfile?.phone || "Not provided"}</p>
                      </div>
                    </div>
  
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">City</p>
                        <p className="font-medium">{doctorProfile?.city || "Not provided"}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="font-medium">{doctorProfile?.address || "Not provided"}</p>
                      </div>
                    </div>
                  </div>
                </section>
  
                {/* Account Information */}
                <section>
                  <h2 className="text-xl font-bold text-gray-800 border-b pb-2">About Yourself</h2>
                  <div className="grid grid-cols-1 mt-4">
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="font-[350] font-sans">{doctorProfile?.about}</p>
                      </div>
                    </div>
                  </div>
                </section>
                <section>
                  <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Your Weekly Work Day</h2>
                  <div className="grid grid-cols-1 gap-4 mt-4">
                    {doctorProfile?.workDay?.map((data,index)=>{
                        return(
                            <div key={index} className="flex items-start">
                      <Calendar1 className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">{data.day}</p>
                        <p className="font-medium">{data.workingHours[0]} - {data.workingHours[data.workingHours.length - 1]}</p>
                      </div>
                    </div>
                        )
                    })}
                  </div>
                </section>
                
  
                {/* Account Security */}
                <section>
                  <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Account Security</h2>
                  <div className="mt-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${doctorProfile?.isVerified ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}
                        >
                          {doctorProfile?.isVerified ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        </div>
                        <div className="ml-4">
                          <p className="font-medium">Account Verification</p>
                          <p className="text-sm text-gray-500">
                            {doctorProfile?.isVerified ? "Your account is verified" : "Your account is not verified yet"}
                          </p>
                        </div>
                      </div>
                      {!doctorProfile?.isVerified && (
                        <button onClick={handleOpen} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                          Verify Now
                        </button>
                      )}
                    </div>
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
        </div>
    </div>
   </div>
   
  )
}

export default Doctor_Profile