
import { Stethoscope, Scissors, Baby, Heart, Brain, PiIcon as PsychiatryIcon } from "lucide-react"

const categories = [
  {
    id: 1,
    title: "General Physicians",
    icon: Stethoscope,
    color: "bg-blue-100",
    iconColor: "text-blue-500",
    description:
      "Primary care doctors who diagnose and treat a wide range of health conditions and provide preventive care.",
  },
  {
    id: 2,
    title: "Surgeons",
    icon: Scissors,
    color: "bg-green-100",
    iconColor: "text-green-500",
    description: "Specialists who perform surgical procedures to treat injuries, diseases, and deformities.",
  },
  {
    id: 3,
    title: "Pediatricians",
    icon: Baby,
    color: "bg-yellow-100",
    iconColor: "text-yellow-500",
    description:
      "Doctors who specialize in the physical, emotional, and social health of infants, children, and adolescents.",
  },
  {
    id: 4,
    title: "Cardiologists",
    icon: Heart,
    color: "bg-red-100",
    iconColor: "text-red-500",
    description: "Specialists in diagnosing and treating diseases and conditions of the cardiovascular system.",
  },
  {
    id: 5,
    title: "Neurologists",
    icon: Brain,
    color: "bg-purple-100",
    iconColor: "text-purple-500",
    description:
      "Doctors who specialize in treating disorders of the nervous system, including the brain and spinal cord.",
  },
  {
    id: 6,
    title: "Psychiatrists",
    icon: PsychiatryIcon,
    color: "bg-indigo-100",
    iconColor: "text-indigo-500",
    description: "Medical doctors who specialize in mental health, including substance use disorders.",
  },
]

export default function Our_Specialist() {
  return (
    <section className="py-16 mt-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-blue-900">Our Specialists</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our wide range of medical specialists and book your appointment today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="border border-gray-200 rounded-xl p-6 transition-all duration-300 hover:shadow-lg cursor-pointer"
            >
              <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                <category.icon className={`w-8 h-8 ${category.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{category.title}</h3>
              <p className="text-gray-600">{category.description}</p>
            </div>
          ))}
        </div>

        {/* <div className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">Featured Doctors</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our highly qualified medical professionals are here to provide you with the best care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Dr. Sarah Johnson",
                specialty: "Cardiologist",
                image: "/placeholder.svg?height=300&width=300",
                rating: 4.9,
                reviews: 124
              },
              {
                name: "Dr. Michael Chen",
                specialty: "Neurologist",
                image: "/placeholder.svg?height=300&width=300",
                rating: 4.8,
                reviews: 98
              },
              {
                name: "Dr. Emily Rodriguez",
                specialty: "Pediatrician",
                image: "/placeholder.svg?height=300&width=300",
                rating: 4.9,
                reviews: 156
              },
              {
                name: "Dr. James Wilson",
                specialty: "General Physician",
                image: "/placeholder.svg?height=300&width=300",
                rating: 4.7,
                reviews: 87
              }
            ].map((doctor, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-all hover:shadow-lg">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={doctor.image || "/placeholder.svg"} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-1">{doctor.name}</h3>
                  <p className="text-blue-600 mb-3">{doctor.specialty}</p>
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i} 
                          className={`w-5 h-5 ${i < Math.floor(doctor.rating) ? "text-yellow-400" : "text-gray-300"}`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-gray-600 ml-2">{doctor.rating} ({doctor.reviews} reviews)</span>
                  </div>
                  <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium py-2 px-4 rounded-lg transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div> */}

    
      </div>
    </section>
  );
}

