import { useEffect, useState } from "react"
import { Plus, Minus } from "lucide-react"
import About from "./home/About"
import FeaturedDoctors from "./home/Featured_Doctors"
import { useDispatch, useSelector } from "react-redux"
import { Fetch_Featured_Doctors } from "./redux/action/doctorAction"
import BlogSection from "./home/Blog_Section"
import TestimonialSlider from "./home/Testimonial"
import { Helmet } from "react-helmet"

const steps = [
    {
      number: "01",
      title: "Search For Doctors",
      description: "Search for a doctor based on specialization, location, or availability for your Treatments",
      image: "/images/how1.jpg",
    },
    {
      number: "02",
      title: "Check Doctor Profile",
      description: "Explore detailed doctor profiles on our platform to make informed healthcare decisions.",
      image: "/images/how2.jpg",
    },
    {
      number: "03",
      title: "Schedule Appointment",
      description: "After choose your preferred doctor, select a convenient time slot, & confirm your appointment.",
      image: "/images/how3.webp",
    },
    {
      number: "04",
      title: "Get Your Solution",
      description: "Discuss your health concerns with the doctor and receive the personalized advice & with solution.",
      image: "/images/how4.jpg",
    },
  ]
  const faqItems = [
    {
      question: "How do I find a specialist for my specific medical condition?",
      answer:
        "Our hospital offers a comprehensive 'Find a Doctor' tool on our website where you can search by specialty, condition, or treatment. You can also call our physician referral line at (555) 123-4567 where our staff can match you with the right specialist based on your needs, insurance, and location preferences.",
    },
    {
      question: "What should I bring to my first appointment with a new doctor?",
      answer:
        "For your first visit, please bring your photo ID, insurance card, a list of current medications (including dosages), your medical history summary, any relevant medical records or test results, and a list of questions you may have. Arriving 15 minutes early to complete registration paperwork is recommended.",
    },
    {
      question: "Do your doctors offer telemedicine or virtual appointments?",
      answer:
        "Yes, many of our physicians offer virtual consultations for both new and established patients. Telemedicine appointments are available for non-emergency issues, follow-up visits, and certain specialty consultations. You can schedule a virtual visit through our patient portal or by calling your doctor's office directly.",
    },
    {
      question: "How can I verify a doctor's credentials and experience?",
      answer:
        "All our physicians' profiles on our website include their education, board certifications, years of experience, and special areas of interest. We also provide patient satisfaction ratings and reviews. Additionally, you can verify board certification through the American Board of Medical Specialties website or contact our credentialing department for more information.",
    },
    {
      question: "What insurance plans do your doctors accept?",
      answer:
        "Our medical center works with most major insurance providers including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, Medicare, and Medicaid. Since coverage can vary by doctor and specialty, we recommend contacting our billing department or your specific doctor's office to verify acceptance of your insurance plan before scheduling an appointment.",
    },
  ]
const Aboutt = () => {
    const {featureddoctors,doctorloading} = useSelector((state)=>state.Doctor)
    const [openItem, setOpenItem] = useState(null)
    const dispatch = useDispatch();

  const toggleAccordion = (index) => {
    setOpenItem(openItem === index ? null : index)
  }

   useEffect(()=>{
    dispatch(Fetch_Featured_Doctors())
   },[dispatch])
  return (
    <div>
       <Helmet>
        <title>About Us - Medicare Hub</title>
        <meta
          name="description"
          content="Learn about Medicare Hub – a platform dedicated to connecting patients with trusted doctors and enhancing healthcare experiences."
        />
        <meta
          name="keywords"
          content="About Medicare Hub, Healthcare Platform, Patient Doctor Connection, Online Medical Services"
        />
      </Helmet>
         <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
                <img src="/images/about-main.jpg" className=" h-[400px] w-full object-cover" alt="" />
                <div className=" z-20 absolute top-[50%] left-[30%] min-[500px]:left-[35%] md:left-[45%]">
                    <h2><span className=" text-xl font-[600] text-white mr-4">About</span> </h2>
                </div>
            </div>

            <div>
                <About/>
            </div>
      <section className="py-8 my-10 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <div className="inline-block bg-sky-100 text-sky-600 px-6 py-2 rounded-full text-sm font-medium mb-4">
          Our Working Process
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-navy-900">How We Work</h2>
      </div>

      <div className="relative">
        {/* Connecting lines */}
        <div className="absolute top-[40%] -translate-y-[40%] left-0 right-0 -z-10">
        <img src="https://medically-react.wpolive.com/static/media/shape.5edd8922c81953a3c45652d466928c51.svg" className="w-full max-md:hidden -z-10" alt="" /></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="rounded-full overflow-hidden w-48 h-48 md:w-40 md:h-40 lg:w-48 lg:h-48 border-4 border-white shadow-lg">
                  <img
                    src={step.image || "/placeholder.svg"}
                    alt={step.title}
                    width={300}
                    height={300}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="absolute -top-2 -right-2 bg-sky-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                  {step.number}
                </div>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <div>
            <FeaturedDoctors doctors={featureddoctors} loading={doctorloading}/>
        </div>


    {/* Asked Questions */}
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <p className="text-sky-500 font-medium text-lg">Get Your Answer</p>
        <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl mt-2">Frequently Asked Questions</h2>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Image Section */}
        <div className="relative">
          <div className="relative rounded-lg shadow-lg">
            <img
              src="/images/asked1.jpg"
              alt="Healthcare professionals consulting"
              className="w-full h-[400px] object-cover"
            />
          </div>

          {/* Patient Count Badge */}
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-full shadow-lg p-4 flex items-center gap-3">
            <div className="bg-amber-100 rounded-full p-2">
              <span className="text-2xl">😊</span>
            </div>
            <div>
              <p className="font-bold text-xl">95k+</p>
              <p className="text-gray-600 text-sm">Happy Patients</p>
            </div>
          </div>
        </div>


       

        {/* Custom FAQ Accordion */}
        <div className="mt-12 lg:mt-0">
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-blue-50 rounded-lg overflow-hidden">
                {/* Accordion Header */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-4 flex justify-between items-center hover:bg-blue-100 transition-colors focus:outline-none"
                  aria-expanded={openItem === index}
                  aria-controls={`content-${index}`}
                >
                  <span className="font-medium text-left">{item.question}</span>
                  {openItem === index ? (
                    <Minus className="h-5 w-5 text-sky-500 shrink-0" />
                  ) : (
                    <Plus className="h-5 w-5 text-sky-500 shrink-0" />
                  )}
                </button>

                {/* Accordion Content */}
                <div
                  id={`content-${index}`}
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    openItem === index ? "max-h-96 pb-4 pt-2" : "max-h-0"
                  }`}
                  aria-hidden={openItem !== index}
                >
                  <div className="text-gray-600">{item.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    {/* Asked Questions */}

    <div className=" mt-12">
        <TestimonialSlider/>
    </div>

    <div>
        <BlogSection/>
    </div>

    </div>
  )
}

export default Aboutt