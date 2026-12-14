import React, { useEffect, useState } from "react";
import { Fetch_Doctor_Profile, Update_Doctor_Profile } from "./redux/action/doctorAction";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@mui/material";
// import { useSelector } from "react-redux";

const timeOptions = [
    "12:00 AM", "1:00 AM", "2:00 AM", "3:00 AM", "4:00 AM", "5:00 AM",
    "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
    "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"
  ];
  
  const dayOptions = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
  const types = ["Cardiology", "Orthopedics", "Neurologist", "Pediatrics", "Psychiatry", "Endocrinology", "Dermatologist", "Physicians"]

function Test({setIsEditing}) {
    const [doctorData, setDoctorData] = useState({
        name:"",
        phone:Number,
        type:"",
        speciality:"",
        degree:"",
        experience:"",
        about:"",
        fees:"",
        city:"",
        address:""
    })
    const {doctorProfile,updateloading} = useSelector((state)=>state.Doctor)
    const [profile, setProfile] = useState()
  const [workDays, setWorkDays] = useState([]);
  const [formData, setFormData] = useState({
    day: "",
    workingHours: [],
    open: true,
  });
  const [selectedHour, setSelectedHour] = useState("");
  const [editIndex, setEditIndex] = useState(null);

    const handleChangeImage = (e)=>{
          const file = e.target.files[0]
          setProfile(file)
        }
        const uploadimage = async()=>{
          const data = new FormData();
          data.append("file",profile);
          data.append("upload_preset", "doctor_appointment");
          try {
              const response = await fetch('https://api.cloudinary.com/v1_1/dvshyja15/image/upload', {
                method: 'POST',
                body: data,
              });
              const url = await response.json();
              return url.secure_url;
            } catch (error) {
              console.log(error);
            }
      }
      const dispatch = useDispatch()
      const handleClose = ()=>{
        setIsEditing(false)
      }
    const handleSubmit = async(e)=>{
        e.preventDefault()
        if(profile !== doctorProfile?.profile){
            const url = await uploadimage();
            doctorData.profile = url
            doctorData.workDay = workDays
            dispatch(Update_Doctor_Profile(doctorData,doctorProfile?._id))
        }else{
            doctorData.workDay = workDays
            dispatch(Update_Doctor_Profile(doctorData,doctorProfile?._id)) 
        }
        setIsEditing(false)
        window.scrollTo(0,0)
    }
  const addWorkingHour = () => {
    if (selectedHour && !formData.workingHours.includes(selectedHour)) {
      setFormData((prev) => ({
        ...prev,
        workingHours: [...prev.workingHours, selectedHour],
      }));
    }
    setSelectedHour("");
  };

  const handleAddOrUpdate = () => {
    // if (!formData.day || formData.workingHours.length === 0) return;

    if (editIndex !== null) {
      const updated = [...workDays];
      updated[editIndex] = formData;
      setWorkDays(updated);
      setEditIndex(null);
    } else {
      setWorkDays([...workDays, formData]);
    }

    setFormData({ day: "", workingHours: [], open: true });
  };

  const handleDelete = (index) => {
    const filtered = workDays.filter((_, i) => i !== index);
    setWorkDays(filtered);
  };

  const handleEdit = (index) => {
    setFormData(workDays[index]);
    setEditIndex(index);
  };

  const removeHour = (hour) => {
    setFormData((prev) => ({
      ...prev,
      workingHours: prev.workingHours.filter((h) => h !== hour),
    }));
  };
  useEffect(()=>{
    setWorkDays(doctorProfile?.workDay)
  },[doctorProfile])
  useEffect(()=>{
    setDoctorData({
        name:doctorProfile?.name,
        phone:doctorProfile?.phone,
        degree:doctorProfile?.degree,
        type:doctorProfile?.type,
        speciality:doctorProfile?.speciality,
        experience:doctorProfile?.experience,
        about:doctorProfile?.about,
        fees:doctorProfile?.fees,
        city:doctorProfile?.city,
        address:doctorProfile?.address
    })
    setWorkDays(doctorProfile?.workDay)
    setProfile(doctorProfile?.profile)
  },[doctorProfile])
   useEffect(()=>{
          dispatch(Fetch_Doctor_Profile())
        },[dispatch])
        
  

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl p-6 space-y-6">
        

      
          {/* Form Section */}
          <div className="space-y-4">
           <div className=" grid grid-cols-2 gap-4">
           <div className="div space-y-2">
                <label htmlFor="" className=" font-bold">Name: </label>
                <input placeholder="Name" value={doctorData.name} onChange={(e)=>setDoctorData({...doctorData, name:e.target.value})} type="text" className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200" name="name"/>
            </div>
            <div className="div space-y-2">
                <label htmlFor="" className=" font-bold">Phone: </label>
                <input placeholder="Phone no." value={doctorData.phone} onChange={(e)=>setDoctorData({...doctorData, phone:parseInt(e.target.value)})} type="text" className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200" name="phone"/>
            </div>
            <div className="div space-y-2">
                <label htmlFor="" className=" font-bold">Degree: </label>
                <input placeholder="Degree" value={doctorData.degree} onChange={(e)=>setDoctorData({...doctorData, degree:e.target.value})} type="text" className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200" name="degree"/>
            </div>
            <div className="div space-y-2">
                <label htmlFor="" className=" font-bold">Speciality: </label>
                <input placeholder="Speciality" value={doctorData.speciality} onChange={(e)=>setDoctorData({...doctorData, speciality:e.target.value})} type="text" className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200" name="phone"/>
            </div>
            <div className="div space-y-2">
                <label htmlFor="" className=" font-bold">Experience: </label>
                <input placeholder="experience" value={doctorData.experience} onChange={(e)=>setDoctorData({...doctorData, experience:e.target.value})} type="text" className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200" name="phone"/>
            </div>
            <div className="div space-y-2">
                <label htmlFor="" className=" font-bold">Charged Fee: </label>
                <input placeholder="fees" value={doctorData.fees} onChange={(e)=>setDoctorData({...doctorData, fees:e.target.value})} type="text" className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200" name="phone"/>
            </div>
            <div className="div space-y-2">
                <label htmlFor="" className=" font-bold">Address: </label>
                <input placeholder="address" value={doctorData.address} onChange={(e)=>setDoctorData({...doctorData, address:e.target.value})} type="text" className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200" name="phone"/>
            </div>
         <div>
            
            <label htmlFor="" className=" font-bold">Doctor Type: </label>
         <select name="type"
          type="text"
          value={doctorData.type}
          onChange={(e) => setDoctorData({ ...doctorData, type: e.target.value })}
          className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200"
          >{types.map((item,index)=>{
            return  <option value={item} key={index}>{item}</option>
          })}</select>
         </div>
         <div>
         <label htmlFor="" className=" font-bold">Change Image: </label>
            <input type="file" onChange={handleChangeImage} className="w-full text-slate-500 font-medium text-base bg-gray-100 file:cursor-pointer cursor-pointer file:border-0 file:py-2.5 file:px-4 file:mr-4 file:bg-gray-800 file:hover:bg-gray-700 file:text-white rounded"  />
         </div>
           </div>
           <div id="workday" className="div space-y-2">
                <label htmlFor="" className=" font-bold">About: </label>
                <textarea placeholder="About" value={doctorData.about} onChange={(e)=>setDoctorData({...doctorData, about:e.target.value})} type="text" className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200" name="phone"/>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 border-b pb-2 mt-10">📅 Work Day Manager</h2>
          <select name=""
          type="text"
          value={formData.day}
          onChange={(e) => setFormData({ ...formData, day: e.target.value })}
          className="w-full p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200"
          >
            <option value="">Select Day</option>
            {dayOptions.map((item,index)=>{
            return  <option value={item} key={index}>{item}</option>
          })}
          </select>

          <div className="flex gap-3 items-center">
            <select
              value={selectedHour}
              onChange={(e) => setSelectedHour(e.target.value)}
              className="p-3 border rounded-lg shadow-sm focus:ring focus:ring-blue-200"
            >
              <option value="">Select Working Hour</option>
              {timeOptions.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            <button
              onClick={addWorkingHour}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              + Add Hour
            </button>
          </div>

          {/* Working Hours Tags */}
          <div className="flex flex-wrap gap-2">
            {formData.workingHours.map((hour, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-1"
              >
                {hour}
                <button
                  onClick={() => removeHour(hour)}
                  className="text-blue-600 hover:text-blue-900 font-bold"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          {/* Checkbox */}
          <label className="inline-flex items-center gap-2 text-gray-700">
            <input
              type="checkbox"
              checked={formData.open}
              onChange={(e) =>
                setFormData({ ...formData, open: e.target.checked })
              }
              className="form-checkbox h-5 w-5 text-blue-600"
            />
            Open
          </label>

          <button
            onClick={handleAddOrUpdate}
            className="bg-green-600 w-full text-white py-3 rounded-lg font-medium hover:bg-green-700"
          >
            {editIndex !== null ? "Update Work Day" : "Add Work Day"}
          </button>
        </div>

        {/* List Section */}
        <div className="space-y-4">
          {workDays?.map((item, index) => (
            <div
              key={index}
              className="border p-4 rounded-lg bg-gray-50 shadow-sm flex justify-between items-start"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{item.day}</h3>
                <p className="text-sm text-gray-600 mb-1">
                  {item.open ? "🟢 Open" : "🔴 Closed"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.workingHours.map((h, i) => (
                    <span
                      key={i}
                      className="bg-gray-200 text-gray-800 px-2 py-1 text-sm rounded-full"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <a href="#workday">
                <button
                  onClick={() => handleEdit(index)}
                  className="text-yellow-600 hover:text-yellow-800"
                >
                  ✏️ 
                </button>
                </a>
                <button
                  onClick={() => handleDelete(index)}
                  className="text-red-600 hover:text-red-800 red-600"
                >
                  🗑️ 
                </button>
              </div>
            </div>
          ))}
        </div>
       <form action="" onSubmit={handleSubmit}>
       <div className="mt-10">
        <Button type="submit" variant="contained" disabled={updateloading} sx={{width:"100%",background:"#00a63e"}}>{updateloading ? (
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
      ):"Update"}</Button>
        <Button variant="contained" onClick={handleClose} sx={{width:"100%",background:"#e7000b",marginTop:"10px"}}>Cancel</Button>
        </div>
       </form>
      </div>
    </div>
  );
}

export default Test;
