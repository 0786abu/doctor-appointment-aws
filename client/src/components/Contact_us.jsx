import { useState } from "react"
import { Mail, MapPin, Phone } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { Create_Contact } from "./redux/action/contactAction"
import { Helmet } from "react-helmet"

const Contact_us = () => {

  const {createloading} = useSelector((state)=>state.Contact);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })

  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(Create_Contact(formData,setFormData))
    setFormData({
      name: "",
      phone: "",
      email: "",
      message: "",
    })
  }
  return (
    <div>
      <Helmet>
        <title>Contact Us - Medicare Hub</title>
        <meta
          name="description"
          content="Get in touch with Medicare Hub for support, inquiries, or partnership opportunities. We're here to help you."
        />
        <meta
          name="keywords"
          content="Contact Medicare Hub, Support, Healthcare Help, Doctor Appointment Support, Medicare Help Center"
        />
      </Helmet>
       <div>
       <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
                <img src="/images/about-main.jpg" className=" h-[400px] w-full object-cover" alt="" />
                <div className=" z-20 absolute top-[50%] left-[30%] min-[500px]:left-[35%] md:left-[45%]">
                    <h2><span className=" text-xl font-[600] text-white mr-4">Contact Us</span> </h2>
                </div>
            </div>
              
            <div className="w-full max-w-7xl mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Address Card */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <div className="bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 p-8 flex flex-col items-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-5 mb-6">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Address</h2>
            <div className="text-center">
              <p className="text-white/90 text-lg">7 Green Lake Street</p>
              <p className="text-white/90 text-lg">Crawfordsville, IN 47933</p>
            </div>
          </div>
        </div>

        {/* Email Card */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <div className="bg-gradient-to-br from-pink-500 via-rose-500 to-orange-500 p-8 flex flex-col items-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-5 mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Email Us</h2>
            <div className="text-center">
              <p className="text-white/90 text-lg">medically@gmail.com</p>
              <p className="text-white/90 text-lg">medically@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Call Now Card */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <div className="bg-gradient-to-br from-teal-500 via-emerald-500 to-green-500 p-8 flex flex-col items-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-5 mb-6">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Call Now</h2>
            <div className="text-center">
              <p className="text-white/90 text-lg">+1 800 123 456 789</p>
              <p className="text-white/90 text-lg">+1 800 123 654 987</p>
            </div>
          </div>
        </div>
      </div>
    </div>


            {/* form */}
            <div className="w-full max-w-3xl my-20 shadow-lg p-2 md:p-4 rounded-lg  mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h1>
        <p className="text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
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
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
            placeholder="Enter phone no..."
          />
        </div>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200"
          placeholder="Enter your email..."
        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 min-h-[150px]"
          placeholder="Enter your message..."
        />

        <div className="flex justify-center mt-6">
          <button type="submit" className="px-8 py-3 bg-red-400 hover:bg-red-500 text-white font-medium rounded-md">
            {createloading ? "Submit...":"Submit"}
          </button>
        </div>
      </form>
    </div>
            {/* form */}


            <div className=" w-full ">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108889.5994318271!2d74.38790390806437!3d31.474687914166175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190942665a92f3%3A0x6c9db8227d947b22!2sMD%20Health%20Center!5e0!3m2!1sen!2s!4v1744796019461!5m2!1sen!2s" width="100%" height={500} style={{border: 0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />

            </div>
       </div>
    </div>
  )
}

export default Contact_us
