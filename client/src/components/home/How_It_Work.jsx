import { Search, User, Calendar, Stethoscope, Minus, Plus } from "lucide-react"
import { useState } from "react"

export default function HowItWorks() {
    const [openAccordion, setOpenAccordion] = useState(null)

    const toggleAccordion = (index) => {
      setOpenAccordion(openAccordion === index ? null : index)
    }
  
    const accordionItems = [
      {
        id: 1,
        title: "01. Our Vision",
        content:
          "Our vision is to be the leading healthcare provider that transforms the traditional doctor-patient relationship through technology. We aim to create a healthcare ecosystem where patients can easily access quality care, doctors can efficiently manage their practice, and communities thrive with improved health outcomes. By 2030, we envision a world where healthcare is accessible, affordable, and personalized for everyone.",
      },
      {
        id: 2,
        title: "02. Our Mission",
        content:
          "Our mission is to simplify the healthcare journey by connecting patients with the right doctors at the right time. We strive to empower patients with information and tools to make informed healthcare decisions, while providing doctors with a platform to expand their reach and improve patient care. Through innovation and compassion, we're committed to removing barriers to healthcare access and improving the overall patient experience.",
      },
    ]
  const steps = [
    {
      icon: Search,
      title: "Search For Doctors",
      description: "Search for a doctor based on specialization, location, or availability for your Treatments",
      color: "bg-blue-500",
    },
    {
      icon: User,
      title: "Check Doctor Profile",
      description: "Explore detailed doctor profiles on our platform to make informed healthcare decisions.",
      color: "bg-orange-500",
    },
    {
      icon: Calendar,
      title: "Schedule Appointment",
      description: "After choose your preferred doctor, select a convenient time slot, & confirm your appointment.",
      color: "bg-cyan-500",
    },
    {
      icon: Stethoscope,
      title: "Get Your Solution",
      description: "Discuss your health concerns with the doctor and receive the personalized advice & with solution.",
      color: "bg-indigo-500",
    },
  ]

  return (
    <section className="py-16 mt-20 bg-[#000F28] text-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left side - Images */}
          <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/how1.jpg"
                alt="Doctor with patients"
                className="w-full object-cover rounded-md"
              />
              <img
                src="/images/how2.jpg"
                alt="Doctor with patients"
                className="w-full object-cover rounded-md"
              />
              <img
                src="/images/how3.webp"
                alt="Doctor with patients"
                className="w-full object-cover rounded-md"
              />
              <img
                src="/images/how4.jpg"
                alt="Doctor with patients"
                className="w-full object-cover rounded-md"
              />
          </div>

          {/* Right side - Content */}
          <div>
            <div className="inline-block bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-4">
              Why Book With Us
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              We are committed to understanding your{" "}
              <span className="text-blue-400">unique needs and delivering care.</span>
            </h2>

            <p className="text-blue-100 mb-8">
              As a trusted healthcare provider in our community, we are passionate about promoting health and wellness
              beyond the clinic. We actively engage in community outreach programs, health fairs, and educational
              workshop.
            </p>

            {/* Accordion */}
            <div className="space-y-4">
              {accordionItems.map((item, index) => (
                <div key={item.id} className="border border-blue-800 rounded-lg overflow-hidden">
                  <div
                    className="p-4 flex justify-between items-center cursor-pointer"
                    onClick={() => toggleAccordion(index)}
                  >
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <button className="w-8 h-8 bg-blue-800 rounded-md flex items-center justify-center transition-all duration-300">
                      {openAccordion === index ? (
                        <Minus className="w-5 h-5 text-white" />
                      ) : (
                        <Plus className="w-5 h-5 text-white" />
                      )}
                    </button>
                  </div>
                  <div
                    className={`px-4 overflow-hidden transition-all duration-300 ${
                      openAccordion === index ? "max-h-40 pb-4" : "max-h-0"
                    }`}
                  >
                    <p className="text-blue-200">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className={`${step.color} w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-blue-200">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

