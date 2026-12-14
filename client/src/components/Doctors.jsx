
import { Button } from '@mui/material';
// import Star from "../components/screen/Star"
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { fetch_Doctors } from './redux/action/doctorAction';
import { Heart, MapPin, Star, University } from 'lucide-react';
import Loader from "./Loader"
import { Link } from 'react-router-dom';
import { fetch_Categories } from './redux/action/extraAction';
import { Helmet } from 'react-helmet';


const Burgers = () => {
    const {doctors,doctorloading} = useSelector((state)=>state.Doctor);
    const {categories,categoryloading} = useSelector((state)=>state.Extra);
    const dispatch = useDispatch();
    const [type, setType] = useState("")
    const [name, setName] = useState("")

    useEffect(()=>{
        dispatch(fetch_Doctors(type,name))
        dispatch(fetch_Categories())
        
      },[dispatch,type,name])

    const clearFilter = ()=>{
        setType("")
    }

  
  return (
    <div>
      <Helmet>
  <title>Find & Book Top Doctors | Medicare Hub</title>
  <meta 
    name="description" 
    content="Explore verified doctors on Medicare Hub. View doctor profiles, check specialties, and book appointments instantly." 
  />
  <meta 
    name="keyword" 
    content="Find Doctors, Book Doctor Appointment, Online Consultation, Medicare Doctors, Healthcare Professionals" 
  />
</Helmet>
        <div className="wrapper">
            <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
                <img src="/images/doctors-banner.webp" className=" h-[400px] w-full object-cover" alt="" />
                <div className=" z-20 absolute top-[50%] left-[30%] min-[500px]:left-[35%] md:left-[45%]">
                    <h2><span className=" text-xl font-[600] text-white mr-4">Home</span> <span className=" text-white">{">"}</span> <span className=" text-lg ml-4 text-white underline font-[600] underline-offset-2">Doctors</span></h2>
                </div>
            </div>
            <div className="down-side min-h-screen">
                <div className=" text-center my-10">
                    <h2 className=" text-[#642f21] text-2xl md:text-4xl font-extrabold">Our Special Menu</h2>
                    <h2 className=' text-2xl font-bold my-2 text-center'>Total Results ({doctors?.length})</h2>
                </div>
                <div className="shop-wrapper max-w-[90%] lg:max-w-[85%] m-auto mb-10">
                    <div className=" flex max-[700px]:flex-col gap-4">
                        <div className="sec-1 w-full  min-[700px]:w-[30%] lg:w-[25%]">
                            <div className="wrapper sticky top-24 border border-gray-400 rounded-md py-4">
                                <div className="search w-[90%] m-auto my-2">
                                    <label className=" text-base font-[500]">Search Input</label>
                                    <input id='doctorname' value={name} type="text" placeholder="Enter doctor name" onChange={(e)=>setName(e.target.value)} className=" h-10 p-2 w-full border-b outline-none text-base font-[300]" />
                                </div>
                                <div className="category w-[90%] m-auto">
                                    <h2 className=" font-[600] text-base lg:text-lg my-2 ">Find By Category</h2>
                                    {categoryloading ? (
  <div className="space-y-2">
    {categories?.map((c) => {
      return (
        <div key={c._id} className="space-x-2">
          <input
            type="radio"
            name="type"
            value={c.name}
            checked={c.name === type}  // Controlled check
            onChange={(e) => setType(e.target.value)}  // Update state on change
          />
          <label>{c.name}</label>
        </div>
      );
    })}
  </div>
) : (
  <div className="space-y-2">
    {categories?.map((c) => {
      return (
        <div key={c._id} className="space-x-2">
          <input
            type="radio"
            name="type"
            value={c.name}
            checked={c.name === type}  // Controlled check
            onChange={(e) => setType(e.target.value)}  // Update state on change
          />
          <label>{c.name}</label>
        </div>
      );
    })}
  </div>
)}

                                </div>
                                <div className=' m-2 mt-4'>
                                  <Button variant='contained' onClick={clearFilter}>Clear Filter</Button>
                                </div>
                            </div>
                        </div> 
                        <div className="sec-2 w-full min-[700px]:w-[70%] lg:w-[75%]">
                          
                             {doctorloading ? (<Loader vh={60}/>): doctors?.length===0 ? (<div className=' flex justify-center items-center h-[60vh]'>
                                <h2 className=' text-4xl font-sans '>No Doctors Found</h2>
                             </div>):(
                              <div className="wrapper">
                                 <div className=" grid lg:grid-cols-3 max-[450px]:grid-cols-1 grid-cols-2 gap-4">
                                 {doctors?.map((doctor) => (
              <div
                key={doctor._id}
                className="bg-gray-50 rounded-lg hover:-translate-y-2 duration-300 overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                {/* Doctor Image */}
                <div className="relative h-64">
                  <img
                    src={doctor.profile || "/placeholder.svg"}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
   
                  {/* Rating */}
                  <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-md flex items-center">
                    <Star className="w-4 h-4 mr-1 fill-white" />
                    <span className="text-sm font-medium">{doctor.rating}</span>
                  </div>
   
                  {/* Favorite Button */}
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
   
                {/* Doctor Info */}
                <div className="md:p-3 p-2 lg:p-4">
                  {/* Specialty */}
                  <div className="flex items-center mb-2">
                    {/* <div className={`w-1 h-5 ${doctor.specialtyColor} mr-2`}></div> */}
                    <span className="text-gray-600">{doctor.speciality.slice(0,20)}</span>
   
                    {doctor.available && (
                      <div className="ml-auto flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                        <span className="text-green-500 text-sm">Available</span>
                      </div>
                    )}
                  </div>
   
                  {/* Name */}
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{doctor.name}</h3>
   
                  {/* Location & Duration */}
                  <div className=" text-gray-500 space-y-2 text-sm mb-4">
                    <div className=" flex items-center gap-1">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{doctor.city}</span>
                    </div>
                    {/* <span className="mx-2">•</span> */}
                   <div className=" flex items-center gap-1">
                   <University className="w-4 h-4 mr-1" />
                   <span>{doctor.degree}</span>
                   </div>
                  </div>
   
                  {/* Fee & Book Button */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Consultation Fees</p>
                      <p className="text-xl font-bold text-orange-500">${doctor.fees}</p>
                    </div>
   
                    <a href={`/doctor_detail/${doctor._id}`}>
                    <button className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                      View More
                    </button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
                                 </div>
                                
                             {/* {count>8 && (
                                <ul className="flex space-x-5 justify-center mt-8 font-[sans-serif]">
                                <li
                                    onClick={
                                      () => {
                                        setCurrentPage((prev) => Math.max(prev - 1, 1));                                        
                                        window.scrollTo({ top: 200, behavior: "smooth" });
                                      }                                     
                                    }
                                    className={`flex items-center justify-center shrink-0 cursor-pointer text-base font-bold text-blue-600 h-9 rounded-md ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                                >
                                    Prev
                                </li>
                                {Array.from({ length: Totalpages }, (_, index) => (
                                    <li
                                        key={index + 1}
                                        onClick={() => {
                                          setCurrentPage(index + 1);
                                          window.scrollTo({ top: 200, behavior: "smooth" });
                                        }}
                                        className={`flex items-center justify-center shrink-0 hover:bg-gray-50 border-2 cursor-pointer text-base font-bold ${
                                            currentPage === index + 1 ? "bg-blue-500 text-white" : "text-gray-800"
                                        } px-[13px] h-9 rounded-md`}
                                    >
                                        {index + 1}
                                    </li>
                                ))}
                                <li
                                    onClick={() => {setCurrentPage((prev) => Math.min(prev + 1, Totalpages));
                                      window.scrollTo({ top: 200, behavior: "smooth" });}}
                                    className={`flex items-center justify-center shrink-0 cursor-pointer text-base font-bold text-blue-600 h-9 rounded-md ${
                                        currentPage === Totalpages ? "opacity-50 cursor-not-allowed" : ""
                                    }`}
                                >
                                    Next
                                </li>
                                                          </ul>
                             )} */}

                          </div>
                           )}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Burgers