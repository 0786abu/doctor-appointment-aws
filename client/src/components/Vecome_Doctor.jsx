import { useEffect, useState } from "react"
import { Clock, Trash2 } from "lucide-react"
import { Button } from "@mui/material"
import { setCreateDoctorLoading } from "./redux/slice/doctorSlice"
import { useDispatch, useSelector } from "react-redux"
import { fetch_Categories } from "./redux/action/extraAction"
import { Doctor_Registered } from "./redux/action/doctorAction"
import { useNavigate } from "react-router-dom"
// import { City } from "country-state-city";


const timeOptions = [
    "12:00 AM",
    "1:00 AM",
    "2:00 AM",
    "3:00 AM",
    "4:00 AM",
    "5:00 AM",
    "6:00 AM",
    "7:00 AM",
    "8:00 AM",
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
    "8:00 PM",
    "9:00 PM",
    "10:00 PM",
    "11:00 PM",
]
  
  const dayOptions = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  const cities = ["Aberdeen", "Abilene", "Akron", "Albany", "Albuquerque", "Alexandria", "Allentown", "Amarillo", "Anaheim", "Anchorage", "Ann Arbor", "Antioch", "Apple Valley", "Appleton", "Arlington", "Arvada", "Asheville", "Athens", "Atlanta", "Atlantic City", "Augusta", "Aurora", "Austin", "Bakersfield", "Baltimore", "Barnstable", "Baton Rouge", "Beaumont", "Bel Air", "Bellevue", "Berkeley", "Bethlehem", "Billings", "Birmingham", "Bloomington", "Boise", "Boise City", "Bonita Springs", "Boston", "Boulder", "Bradenton", "Bremerton", "Bridgeport", "Brighton", "Brownsville", "Bryan", "Buffalo", "Burbank", "Burlington", "Cambridge", "Canton", "Cape Coral", "Carrollton", "Cary", "Cathedral City", "Cedar Rapids", "Champaign", "Chandler", "Charleston", "Charlotte", "Chattanooga", "Chesapeake", "Chicago", "Chula Vista", "Cincinnati", "Clarke County", "Clarksville", "Clearwater", "Cleveland", "College Station", "Colorado Springs", "Columbia", "Columbus", "Concord", "Coral Springs", "Corona", "Corpus Christi", "Costa Mesa", "Dallas", "Daly City", "Danbury", "Davenport", "Davidson County", "Dayton", "Daytona Beach", "Deltona", "Denton", "Denver", "Des Moines", "Detroit", "Downey", "Duluth", "Durham", "El Monte", "El Paso", "Elizabeth", "Elk Grove", "Elkhart", "Erie", "Escondido", "Eugene", "Evansville", "Fairfield", "Fargo", "Fayetteville", "Fitchburg", "Flint", "Fontana", "Fort Collins", "Fort Lauderdale", "Fort Smith", "Fort Walton Beach", "Fort Wayne", "Fort Worth", "Frederick", "Fremont", "Fresno", "Fullerton", "Gainesville", "Garden Grove", "Garland", "Gastonia", "Gilbert", "Glendale", "Grand Prairie", "Grand Rapids", "Grayslake", "Green Bay", "GreenBay", "Greensboro", "Greenville", "Gulfport-Biloxi", "Hagerstown", "Hampton", "Harlingen", "Harrisburg", "Hartford", "Havre de Grace", "Hayward", "Hemet", "Henderson", "Hesperia", "Hialeah", "Hickory", "High Point", "Hollywood", "Honolulu", "Houma", "Houston", "Howell", "Huntington", "Huntington Beach", "Huntsville", "Independence", "Indianapolis", "Inglewood", "Irvine", "Irving", "Jackson", "Jacksonville", "Jefferson", "Jersey City", "Johnson City", "Joliet", "Kailua", "Kalamazoo", "Kaneohe", "Kansas City", "Kennewick", "Kenosha", "Killeen", "Kissimmee", "Knoxville", "Lacey", "Lafayette", "Lake Charles", "Lakeland", "Lakewood", "Lancaster", "Lansing", "Laredo", "Las Cruces", "Las Vegas", "Layton", "Leominster", "Lewisville", "Lexington", "Lincoln", "Little Rock", "Long Beach", "Lorain", "Los Angeles", "Louisville", "Lowell", "Lubbock", "Macon", "Madison", "Manchester", "Marina", "Marysville", "McAllen", "McHenry", "Medford", "Melbourne", "Memphis", "Merced", "Mesa", "Mesquite", "Miami", "Milwaukee", "Minneapolis", "Miramar", "Mission Viejo", "Mobile", "Modesto", "Monroe", "Monterey", "Montgomery", "Moreno Valley", "Murfreesboro", "Murrieta", "Muskegon", "Myrtle Beach", "Naperville", "Naples", "Nashua", "Nashville", "New Bedford", "New Haven", "New London", "New Orleans", "New York", "New York City", "Newark", "Newburgh", "Newport News", "Norfolk", "Normal", "Norman", "North Charleston", "North Las Vegas"]

const Vecome_Doctor = ({style,func}) => {
    const {createloading} = useSelector((state)=>state.Doctor)
    const {categories} = useSelector((state)=>state.Extra)
     const [formData, setFormData] = useState({
        name: "",
        email: "",
        password:"",
        phone: "",
        type:"",
        speciality:"",
        degree:"",
        experience:"",
        about:"",
        fees:"",
        city:"",
        address:"",
        workDay:[],
        
      })
      const [profile, setProfile] = useState("")
      const [resume, setResume] = useState("")
      const navigate = useNavigate();

      const dispatch = useDispatch();
    
      const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }))
      }
      const [workday, setWorkday] = useState({
          day: "",
          workingHours: ["9:00 AM"],
          open: true,
        })
      
        const [entries, setEntries] = useState([])
        const [selectedTime, setSelectedTime] = useState("9:00 AM")
      
        const handleDayChange = (e) => {
          setWorkday({ ...workday, day: e.target.value })
        }
      
        const handleOpenChange = (e) => {
          setWorkday({ ...workday, open: e.target.checked })
        }
      
        const handleAddHour = () => {
          if (selectedTime && !workday.workingHours.includes(selectedTime)) {
            setWorkday({
              ...workday,
              workingHours: [...workday.workingHours, selectedTime],
            })
          }
        }
      
        const handleRemoveHour = (index) => {
          const updatedHours = [...workday.workingHours]
          updatedHours.splice(index, 1)
          setWorkday({ ...workday, workingHours: updatedHours })
        }
      
        const handleAddworkday = (e) => {
          e.preventDefault();
          if (!workday.day) return
      
          // Check if we're updating an existing entry
          const existingEntryIndex = entries.findIndex((entry) => entry.day === workday.day)
      
          if (existingEntryIndex >= 0) {
            // Update existing entry
            const updatedEntries = [...entries]
            updatedEntries[existingEntryIndex] = {
              ...updatedEntries[existingEntryIndex],
              workingHours: workday.workingHours,
              open: workday.open,
            }
            setEntries(updatedEntries)
          } else {
            // Add new entry
            setEntries([
              ...entries,
              {
                id: Date.now().toString(),
                day: workday.day,
                workingHours: workday.workingHours,
                open: workday.open,
              },
            ])
            console.log(entries)
          }
          
          // Reset form
          setWorkday({
            day: "",
            workingHours: ["9:00 AM"],
            open: true,
          })
        }
      
      
      
        const handleEditEntry = (entry) => {
          setWorkday({
            day: entry.day,
            workingHours: entry.workingHours,
            open: entry.open,
          })
        }
      
        const handleDeleteEntry = (id) => {
          setEntries(entries.filter((entry) => entry.id !== id))
        }

        const handleChangeImage = (e)=>{
            setProfile(e.target.files[0])
        }
        const handleChangeImage1 = (e)=>{
            setResume(e.target.files[0])
        }

          const uploadProfile = async()=>{
            dispatch(setCreateDoctorLoading())
            const data = new FormData();
            data.append("file",profile);
            data.append("upload_preset", "doctor_profile");
            try {
                const response = await fetch('https://api.cloudinary.com/v1_1/dvshyja15/image/upload', {
                  method: 'POST',
                  body: data,
                });
                const url = await response.json();
                return url.secure_url;
              } catch (error) {
                console.log(error);
              } finally {
                dispatch(setCreateDoctorLoading(false))
              }
        }

          const uploadResume = async()=>{
            dispatch(setCreateDoctorLoading())
            const data = new FormData();
            data.append("file",resume);
            data.append("upload_preset", "doctor_resume");
            try {
                const response = await fetch('https://api.cloudinary.com/v1_1/dvshyja15/image/upload', {
                  method: 'POST',
                  body: data,
                });
                const url = await response.json();
                return url.secure_url;
              } catch (error) {
                console.log(error);
              } finally {
                dispatch(setCreateDoctorLoading(false))
              }
        }

      const handlesubmit = async(e) => {
        e.preventDefault()
        const profileurl = await uploadProfile();
        const resumeurl = await uploadResume();
        formData.profile = profileurl;
        formData.resume = resumeurl;
        formData.workDay = entries
        if(style==="none"){
          dispatch(func(formData))
        }else{
          dispatch(Doctor_Registered(formData,navigate))
        }
      }
      useEffect(()=>{
        dispatch(fetch_Categories())
      },[dispatch])
  return (
    <div>
     {style==="none" ? "":(
       <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
       <img src="https://familiasaude.com.br/wp-content/uploads/2024/08/medico-plano-de-saude.webp" className=" h-[350px] w-full object-cover" alt="" />
       <div className=" z-20 absolute top-[50%] left-[30%] min-[500px]:left-[35%] md:left-[45%]">
           <h2><span className=" text-xl font-[600] text-white mr-4">Become Doctor</span> </h2>
       </div>
   </div>
     )}
            
            <div className="w-full max-w-3xl my-20 shadow-lg border border-gray-200 p-2 md:p-4 rounded-lg  mx-auto">
      {style==="none" ? (
        <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Add Doctor</h1>
        {/* <p className="text-gray-500">
          Fill this form to become doctor and when you submit successfully all details then my team view your request and analys your documents if you deserving the my team you add in doctors list and after creation my team will gave an email of you. 
        </p> */}
      </div>
      ):(
        <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">You Become Doctor</h1>
        <p className="text-gray-500">
          Fill this form to become doctor and when you submit successfully all details then my team view your request and analys your documents if you deserving the my team you add in doctors list and after creation my team will gave an email of you. 
        </p>
      </div>
      )}

      <form onSubmit={handlesubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
            placeholder="Enter name..."
          />

          <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
          placeholder="Enter your email..."
        />

          <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
          placeholder="Enter your Password..."
        />

          <input
            type="number"
            name="phone"
            value={formData.phone}
            onChange={(e)=>setFormData({...formData,phone:+e.target.value})}
            className="px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
            placeholder="Enter phone no..."
          />

          <select name="type" className="w-full h-13 bg-gray-50 border border-gray-200 rounded-md outline-none" onChange={handleChange} value={formData.type} id="">
            <option value="">Select type</option>
            {categories?.map((city,index)=>{
                    return <option value={city.name} key={index}>{city.name}</option>
                })}
          </select>

          <input
            type="text"
            name="degree"
            maxLength={24}
            value={formData.degree}
            onChange={handleChange}
            className="px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
            placeholder="Enter Degree name"
          />

          <input
            type="text"
            name="speciality"
            maxLength={34}
            value={formData.speciality}
            onChange={handleChange}
            className="px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
            placeholder="Enter Speciality Like(Skin & Hair Treatmen)"
          />
          
          <input
            type="number"
            name="experience"
            value={formData.experience}
            onChange={(e)=>setFormData({...formData,experience:+e.target.value})}
            className="px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
            placeholder="Enter Year Experience"
          />

          <input
            type="number"
            name="fees"
            value={formData.fees}
            onChange={(e)=>setFormData({...formData,fees:+e.target.value})}
            className="px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
            placeholder="Enter Fee charges"
          />

          <select name="city" className="w-full h-13 bg-gray-50 border border-gray-200 rounded-md outline-none" onChange={handleChange} value={formData.city} id="">
                <option value="">Select City</option>
                {cities?.map((city,index)=>{
                    return <option value={city} key={index}>{city}</option>
                })}
          </select>

          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
            placeholder="Enter Address line"
          />
        </div>
      <div>
  <label htmlFor="uploadFile1" className="bg-white text-slate-500 font-semibold text-base rounded max-w-full h-44 flex flex-col items-center justify-center cursor-pointer border-2 border-gray-300 border-dashed mx-auto">
    <svg xmlns="http://www.w3.org/2000/svg" className="w-11 mb-3 fill-gray-500" viewBox="0 0 32 32">
      <path d="M23.75 11.044a7.99 7.99 0 0 0-15.5-.009A8 8 0 0 0 9 27h3a1 1 0 0 0 0-2H9a6 6 0 0 1-.035-12 1.038 1.038 0 0 0 1.1-.854 5.991 5.991 0 0 1 11.862 0A1.08 1.08 0 0 0 23 13a6 6 0 0 1 0 12h-3a1 1 0 0 0 0 2h3a8 8 0 0 0 .75-15.956z" data-original="#000000" />
      <path d="M20.293 19.707a1 1 0 0 0 1.414-1.414l-5-5a1 1 0 0 0-1.414 0l-5 5a1 1 0 0 0 1.414 1.414L15 16.414V29a1 1 0 0 0 2 0V16.414z" data-original="#000000" />
    </svg>
    Upload Profile Picture 400*400
    <input name="profile" type="file" id="uploadFile1" className="hidden" onchange={handleChangeImage} />
    <p className="text-xs font-medium text-slate-400 mt-2">PNG, JPG SVG, WEBP, and GIF are Allowed.</p>
  </label>
  <label htmlFor="uploadFile2" className="bg-white text-slate-500 font-semibold text-base rounded max-w-full h-44 flex flex-col items-center justify-center cursor-pointer border-2 border-gray-300 border-dashed mx-auto">
    <svg xmlns="http://www.w3.org/2000/svg" className="w-11 mb-3 fill-gray-500" viewBox="0 0 32 32">
      <path d="M23.75 11.044a7.99 7.99 0 0 0-15.5-.009A8 8 0 0 0 9 27h3a1 1 0 0 0 0-2H9a6 6 0 0 1-.035-12 1.038 1.038 0 0 0 1.1-.854 5.991 5.991 0 0 1 11.862 0A1.08 1.08 0 0 0 23 13a6 6 0 0 1 0 12h-3a1 1 0 0 0 0 2h3a8 8 0 0 0 .75-15.956z" data-original="#000000" />
      <path d="M20.293 19.707a1 1 0 0 0 1.414-1.414l-5-5a1 1 0 0 0-1.414 0l-5 5a1 1 0 0 0 1.414 1.414L15 16.414V29a1 1 0 0 0 2 0V16.414z" data-original="#000000" />
    </svg>
    Upload Resume
    <input type="file" name="resume" id="uploadFile2" onchange={handleChangeImage1} className="hidden" />
    <p className="text-xs font-medium text-slate-400 mt-2">PNG, JPG SVG, WEBP, and GIF are Allowed.</p>
  </label>
</div>

        <textarea
          name="about"
          value={formData.about}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 min-h-[150px]"
          placeholder="Enter About Yourself 60 to 80 words"
        />

        <div>
            <div className="max-w-3xl mx-auto p-4">
                  <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-gray-200">
                      <h2 className="text-xl font-bold">Working Hours</h2>
                    </div>
                    <div className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label htmlFor="day" className="block text-sm font-medium">
                              Day
                            </label>
                            <select
                              id="day"
                              value={workday.day}
                              onChange={handleDayChange}
                              className="w-full px-3 py-2 border rounded-md"
                            >
                              <option value="">Select day</option>
                              {dayOptions.map((day) => (
                                <option key={day} value={day.toLowerCase()}>
                                  {day}
                                </option>
                              ))}
                            </select>
                          </div>
            
                          <div className="flex items-center space-x-2 pt-8">
                            <input
                              type="checkbox"
                              id="open"
                              checked={workday.open}
                              onChange={handleOpenChange}
                              className="h-4 w-4"
                            />
                            <label htmlFor="open" className="text-sm font-medium">
                              Open
                            </label>
                          </div>
                        </div>
            
                        <div className="space-y-4">
                          <label className="block text-sm font-medium">Working Hours</label>
            
                          {workday.workingHours.map((hour, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <div className="flex-1 flex items-center border rounded-md px-3 py-2 bg-gray-50">
                                <Clock className="h-4 w-4 mr-2 text-gray-500" />
                                <span>{hour}</span>
                              </div>
                              <button
                                type="button"
                                className="p-2 text-gray-500 hover:text-red-500"
                                onClick={() => handleRemoveHour(index)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
            
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                            <div>
                              <label htmlFor="selectedTime" className="block text-sm font-medium mb-1">
                                Time
                              </label>
                              <select
                                id="selectedTime"
                                value={selectedTime}
                                onChange={(e) => setSelectedTime(e.target.value)}
                                className="w-full px-3 py-2 border rounded-md"
                              >
                                {timeOptions.map((time) => (
                                  <option key={time} value={time}>
                                    {time}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="flex items-end">
                              <Button
                                type="button"
                                variant="contained"
                                onClick={handleAddHour}
                                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                              >
                                Add Hour
                              </Button>
                            </div>
                          </div>
                        </div>
            
                        <Button variant="contained" type="submit" onClick={handleAddworkday} className="w-full px-4 mt-2 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                          {workday.day && entries.some((e) => e.day === workday.day) ? "Update" : "Add"} Working Day
                        </Button>
                    </div>
                  </div>
            
                  {entries.length > 0 && (
                    <div className="mt-8 space-y-4">
                      <h2 className="text-xl font-bold">Saved Working Hours</h2>
                      {entries.map((entry) => (
                        <div key={entry.id} className="bg-white border rounded-lg shadow-sm overflow-hidden">
                          <div className="flex justify-between items-center p-4 border-b">
                            <div>
                              <h3 className="font-medium capitalize">{entry.day}</h3>
                              <p className="text-sm text-gray-500">{entry.open ? "Open" : "Closed"}</p>
                            </div>
                            <div className="flex space-x-2">
                              <button
                                className="px-3 py-1 border rounded-md text-sm hover:bg-gray-50"
                                onClick={() => handleEditEntry(entry)}
                              >
                                Edit
                              </button>
                              <button
                                className="px-3 py-1 bg-red-50 border border-red-200 text-red-600 rounded-md text-sm hover:bg-red-100"
                                onClick={() => handleDeleteEntry(entry.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          <div className="p-4 bg-gray-50">
                            <h4 className="text-sm font-medium mb-2">Hours:</h4>
                            <ul className="space-y-1">
                              {entry.workingHours.map((hour, idx) => (
                                <li key={idx} className="text-sm flex items-center">
                                  <Clock className="h-3 w-3 mr-2 text-gray-500" />
                                  {hour}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
        </div>

        <div className="flex justify-center mt-6">
          <Button variant="contained" sx={{width:"100%"}} type="submit">
          {createloading ? (
    <>
      Submit Data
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
    "Submit Data"
  )}
          </Button>
        </div>
      </form>
    </div>
    </div>
  )
}

export default Vecome_Doctor
