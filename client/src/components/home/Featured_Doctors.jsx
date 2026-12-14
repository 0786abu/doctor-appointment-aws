import { Heart, Star, MapPin, Clock, University } from "lucide-react"
import Loader from "../Loader"
import { Link } from "react-router-dom"
import { Button } from "@mui/material"



export default function FeaturedDoctors({doctors,loading}) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-center mb-4">
          <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">Featured Doctors</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-blue-900">Our Highlighted Doctors</h2>

       {loading ? (<Loader vh={10}/>):(
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto gap-6">
         {doctors?.slice(0,4).map((doctor) => (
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
      {doctors?.length>4 && (
         <div className=" text-center my-10">
        <Link to="/featured-doctors"> <Button variant="contained" sx={{background:"#1c398e"}}>See all</Button></Link>
        </div>
      )}
      </div>
    </section>
  )
}

