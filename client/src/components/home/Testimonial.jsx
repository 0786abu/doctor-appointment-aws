import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    title: "Nice Treatment",
    content:
      "I had a great experience with Dr. Chen. She was not only professional but also made me feel comfortable discussing.",
    rating: 5,
    name: "Rayan Smith",
    location: "United States",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 2,
    title: "Excellent Service",
    content:
      "I had a wonderful experience the staff was friendly and attentive, and Dr. Smith took the time to explain everything clearly.",
    rating: 5,
    name: "Sofia Doe",
    location: "United States",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 3,
    title: "Nice Treatment",
    content:
      "I had a wonderful experience the staff was friendly and attentive, and Dr. Smith took the time to explain everything clearly.",
    rating: 5,
    name: "Deny Hendrawan",
    location: "United States",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 4,
    title: "Professional Care",
    content:
      "The entire team was exceptional. Dr. Johnson provided thorough explanations and answered all my questions patiently.",
    rating: 5,
    name: "Michael Brown",
    location: "Canada",
    image: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 5,
    title: "Great Experience",
    content:
      "From scheduling to treatment, everything was smooth. The clinic is modern and the staff is very professional.",
    rating: 5,
    name: "Emily Parker",
    location: "United Kingdom",
    image: "/placeholder.svg?height=60&width=60",
  },
]


const statistics = [
  {
    value: "300+",
    label: "Doctors Available",
    color: "border-blue-500",
  },
  {
    value: "18+",
    label: "Specialities",
    color: "border-purple-500",
  },
  {
    value: "30K",
    label: "Bookings Done",
    color: "border-blue-700",
  },
  {
    value: "97+",
    label: "Hospitals & Clinic",
    color: "border-pink-500",
  },
  {
    value: "317+",
    label: "Lab Tests Available",
    color: "border-blue-500",
  },
]

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleItems, setVisibleItems] = useState(3)
  const sliderRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  // eslint-disable-next-line no-unused-vars
  const [scrollLeft, setScrollLeft] = useState(0)

  // Update visible items based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(1)
      } else if (window.innerWidth < 1024) {
        setVisibleItems(2)
      } else {
        setVisibleItems(3)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const totalSlides = testimonials.length
  const maxIndex = totalSlides - visibleItems

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0))
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => Math.min(prevIndex + 1, maxIndex))
  }

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    if (!sliderRef.current) return

    setIsDragging(true)
    setStartX(e.pageX - sliderRef.current.offsetLeft)
    setScrollLeft(sliderRef.current.scrollLeft)

    // Prevent text selection during drag
    document.body.style.userSelect = "none"
  }

  const handleMouseMove = (e) => {
    if (!isDragging || !sliderRef.current) return

    const x = e.pageX - sliderRef.current.offsetLeft
    const walk = (x - startX) * 2 // Scroll speed multiplier

    // Calculate new index based on drag distance
    const slideWidth = sliderRef.current.clientWidth / visibleItems
    const dragThreshold = slideWidth / 4 // Threshold to trigger slide change

    if (Math.abs(walk) > dragThreshold) {
      if (walk > 0 && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1)
      } else if (walk < 0 && currentIndex < maxIndex) {
        setCurrentIndex(currentIndex + 1)
      }
      setIsDragging(false)
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    document.body.style.userSelect = ""
  }

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false)
      document.body.style.userSelect = ""
    }
  }

  return (
    <section className="py-16 bg-[url('/images/Blur.png')] bg-cover bg-no-repeat bg-center px-4">
      <div className="container max-w-6xl mx-auto">
        <div className="flex justify-center mb-4">
          <span className=" text-white px-4 py-2 rounded-full text-sm font-medium">Testimonials</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-blue-900">
          15k Users Trust MedBook Worldwide
        </h2>

        <div className="relative mb-16">
          <div
            ref={sliderRef}
            className="overflow-hidden cursor-grab"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleItems)}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="flex-shrink-0 px-3" style={{ width: `${100 / visibleItems}%` }}>
                  <div className="bg-white p-6 rounded-lg shadow-sm h-full relative">
                    {/* Rating */}
                    <div className="flex mb-3">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote icon */}
                    <div className="absolute top-6 right-6 text-orange-500">
                      <Quote className="w-8 h-8 opacity-50" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-blue-900 mb-2">{testimonial.title}</h3>

                    {/* Content */}
                    <p className="text-gray-600 mb-6">{testimonial.content}</p>

                    {/* User */}
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                        <img
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                        <p className="text-gray-500 text-sm">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`absolute top-1/2 left-0 -translate-y-1/2 -ml-4 bg-white rounded-full p-2 shadow-md z-10 ${
              currentIndex === 0 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
            }`}
          >
            <ChevronLeft className="w-6 h-6 text-blue-900" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className={`absolute top-1/2 right-0 -translate-y-1/2 -mr-4 bg-white rounded-full p-2 shadow-md z-10 ${
              currentIndex >= maxIndex ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
            }`}
          >
            <ChevronRight className="w-6 h-6 text-blue-900" />
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
          {statistics.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <h3 className={`text-3xl md:text-4xl font-bold text-blue-900 mb-1 pb-1 border-b-4 ${stat.color}`}>
                {stat.value}
              </h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

