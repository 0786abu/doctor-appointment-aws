import { useState } from "react"
import { Facebook } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { PatientRegister } from "../redux/action/authAction"
import { Helmet } from "react-helmet"

export default function PatientRegisterWithIllustration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })
  const {createloading} = useSelector((state)=>state.Auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(PatientRegister(formData,navigate))
  }

  return (
    <div className="container mx-auto px-4 py-12 my-20 max-w-6xl">
      <Helmet>
  <title>Sign Up - Medicare Hub</title>
  <meta
    name="description"
    content="Create your Medicare Hub account to connect with trusted doctors, book appointments, and manage your health records securely."
  />
  <meta
    name="keywords"
    content="Sign Up, Register, Create Account, Medicare Registration, Patient Signup, Doctor Signup"
  />
</Helmet>
      <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-8">
        {/* Left side illustration */}
        <div className="w-full flex justify-center">
          <div className="relative w-full h-[400px]">
            <img
              src="/images/ece4acf86598eb59a48d.png"
              alt="Patient and doctor illustration"
              fill
              className="object-cover w-[350px] sm:w-[500px] m-auto"
            />
          </div>
        </div>

        {/* Right side form */}
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-navy-900">Patient Register</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e)=>setFormData({...formData, name:e.target.value})}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.mobileNumber}
                  onChange={(e)=>setFormData({...formData, email:e.target.value})}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="Create Password"
                  value={formData.password}
                  onChange={(e)=>setFormData({...formData, password:e.target.value})}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="text-right">
                <Link to="/login" className="text-blue-500 hover:underline text-sm">
                  Already have an account?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-md hover:from-blue-600 hover:to-blue-700 transition-all duration-200"
              >
                  {createloading ? (
    <>
      Sign Up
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
    "Sign Up"
  )}
              </button>

              <div className="relative flex items-center justify-center my-4">
                <div className="border-t border-gray-300 w-full"></div>
                <span className="bg-white px-3 text-gray-500 text-sm relative">or</span>
                <div className="border-t border-gray-300 w-full"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="flex items-center justify-center py-2.5 px-4 bg-[#4267B2] text-white font-medium rounded-md hover:bg-[#365899] transition-all duration-200"
                >
                  <Facebook className="w-5 h-5 mr-2" />
                  Login
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center py-2.5 px-4 bg-[#EA4335] text-white font-medium rounded-md hover:bg-[#D33C2B] transition-all duration-200"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                    <path d="M1 1h22v22H1z" fill="none" />
                  </svg>
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

