import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Fetch_Featured_Doctors } from './redux/action/doctorAction';
import Loader from './Loader';
import { Heart, MapPin, Star, University } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const All_Featured_Doctors = () => {
    const {featureddoctors,doctorloading} = useSelector((state)=>state.Doctor);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(Fetch_Featured_Doctors());
    },[dispatch])
  return (
    <div>
      <Helmet>
        <title>High Rated Doctors - Medicare Hub</title>
        {/* <meta
          name="description"
          content="Create your Medicare Hub account to connect with trusted doctors, book appointments, and manage your health records securely."
        /> */}
      </Helmet>
    <div>
    <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
  <img src="/images/profile_banner.jpg" className=" h-[250px] w-full object-cover" alt="" />
</div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-sans font-extrabold mt-10 text-center">Featured Doctors</h2>
<div className="my-20">
{doctorloading ? (<Loader vh={10}/>):(
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto gap-6">
         {featureddoctors?.slice(0,4).map((doctor) => (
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
                   <p className="text-xl font-bold text-orange-500">{doctor.fees}</p>
                 </div>

                <Link to={`/doctor_detail/${doctor._id}`}>
                <button className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                   View More
                 </button>
                </Link>
               </div>
             </div>
           </div>
         ))}
       </div>
       )}
</div>
    </div>

    </div>
  )
}

export default All_Featured_Doctors
