

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { fetch_Categories } from "../redux/action/extraAction";
import Loader from "../Loader";



export default function CategorySlider() {
  const {categories,categoryloading} = useSelector((state)=>state.Extra);
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleItems, setVisibleItems] = useState(5)
  const sliderRef = useRef(null)
  const dispatch = useDispatch();

  // Update visible items based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(1)
      } else if (window.innerWidth < 768) {
        setVisibleItems(2)
      } else if (window.innerWidth < 1024) {
        setVisibleItems(3)
      } else if (window.innerWidth < 1280) {
        setVisibleItems(4)
      } else {
        setVisibleItems(5)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const totalSlides = categories?.length
  const maxIndex = totalSlides - visibleItems

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0))
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => Math.min(prevIndex + 1, maxIndex))
  }
  useEffect(()=>{
    dispatch(fetch_Categories())
},[dispatch])

  return (
    <section className="py-16 md:mx-6 mx-2 lg:mx-10 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-center mb-4">
          <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">Top Specialties</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-blue-900">
          Highlighting the Care & Support
        </h2>

        {categoryloading ? (<Loader vh={20}/>):(
          <div className="relative">
          <div ref={sliderRef} className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleItems)}%)` }}
            >
              {categories.map((specialty) => (
                <div key={specialty._id} className="flex-shrink-0 px-2" style={{ width: `${100 / visibleItems}%` }}>
                  <div className="relative rounded-lg overflow-hidden group cursor-pointer">
                    {/* Background Image */}
                    <div className="h-64 bg-gray-200 relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-blue-900/30 z-10"></div>
                      <img
                        src={specialty.image}
                        alt={specialty.name}
                        className="w-full h-full object-cover group-hover:scale-105 duration-300 transition-all"
                      />
                    </div>

                    {/* Text */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-center text-white z-20">
                      <h3 className="text-xl font-bold mb-1">{specialty.name}</h3>
                      <p className="text-sm text-blue-100">{specialty.numOfDoctors} Doctors</p>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-blue-600/0 transition-colors duration-300 group-hover:bg-blue-600/20 z-10"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`absolute top-1/2 left-0 -translate-y-1/2 -ml-4 bg-white rounded-full p-2 shadow-md z-30 ${
              currentIndex === 0 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
            }`}
          >
            <ChevronLeft className="w-6 h-6 text-blue-900" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className={`absolute top-1/2 right-0 -translate-y-1/2 -mr-4 bg-white rounded-full p-2 shadow-md z-30 ${
              currentIndex >= maxIndex ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
            }`}
          >
            <ChevronRight className="w-6 h-6 text-blue-900" />
          </button>
        </div>
        )}

        {/* Dots Navigation */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === index ? "bg-blue-600" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

