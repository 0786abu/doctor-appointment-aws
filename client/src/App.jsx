import { Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Footer from "./components/Footer"
import PatientRegister from "./components/screen/Register"
import OTPVerify from "./components/screen/OTP_Verify"
import { Toaster } from 'react-hot-toast';
import Login from "./components/screen/Login"
import UserProfile from "./components/screen/User_Profile"
import Doctor_Login from "./components/screen/DOctor_Login"
import Loader from "./components/Loader"
import Doctors from "./components/Doctors"
import DoctorDetail from "./components/Doctor_Detail"
import Scroll from "./components/Scroll"
import Doctor_Dashboard from "./doctor_dashboard/Doctor_Dashboard"
import Doctor_Profile from "./doctor_dashboard/Doctor_Profile"
import Appointment_Requests from "./doctor_dashboard/Appointment_Requests"
import Patient_Appointments from "./components/Patient_Appointments"
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { useEffect, useMemo, useState } from "react"
import PaymentForm from "./components/screen/Make_Payment"
import Customer_Reviews from "./doctor_dashboard/Customer_Reviews"
import Change_Password from "./doctor_dashboard/Change_Password"
import Doctor_Protect from "./doctor_dashboard/Doctor_Protect"
import User_Protect from "./components/screen/User_Protect"
import Admin_Dashboard from "./admin/Admin_Dashbaord"
import Protected_Admin from "./admin/Protected_Admin"
import AllDoctors from "./admin/AllDoctors"
import Admin_Doctor_Detail from "./admin/Admin_Doctor_Detail"
import All_Appointments from "./admin/All_Appointments"
import All_Patients from "./admin/All_Patients"
import Add_DOctor from "./admin/Add_Doctor"
import All_Categories from "./admin/All_Categories"
import UserStats from "./admin/UserStats"
import Appointment_Stats from "./admin/Appointment_Stats"
import Admin_Change_Password from "./admin/Admin_Change_Password"
import Aboutt from "./components/About"
import Contact_us from "./components/Contact_us"
import Vecome_Doctor from "./components/Vecome_Doctor"
import WorkingHoursForm from "./components/Hello"
import Doctor_Verify from "./components/screen/Doctor_Verify"
import All_Featured_Doctors from "./components/All_Featured_Doctors"
import All_Contacts from "./admin/All_Contacts"
import Reports from "./admin/Reports"
import ForgotPassword from "./components/screen/Forgot_Password"
import ResetPassword from "./components/screen/ResetPassword"
const App = () => {
  const location = useLocation();
    
  const hideNavbarRoutes = ["/doctor-dashboard","/doctor-profile","/doctor-appointments","/customer-reviews","/change-password","/admin-dashboard","/admin-dashboard-alldoctors","/admin-dashboard-appointments","/admin-dashboard-patients","/admin-dashboard-adddoctor","/admin-dashboard-categories","/admin-dashboard-userstats","/admin-dashboard-appstat","/admin-change-password","/admin-dashboard-allcontacts","/admin-dashboard-reports","/forgot-password"];
  const dynamicRoutePatterns = [
    /^\/admin-dashboard-doctor\/.+$/,
    /^\/reset-password\/.+$/
  ];
  const shouldShowNavbar = !(
    hideNavbarRoutes.includes(location.pathname) ||
    dynamicRoutePatterns.some((pattern) => pattern.test(location.pathname))
  );
  const [apiKay, setApiKey] = useState("");

  useEffect(()=>{
    const apifetch = async()=>{
      const response = await fetch("http://localhost/api/payment/api-key",{
        method: "GET",
        headers: {
          'Content-Type': 'application/json',
        },
      })
      const data = await response.json()
      setApiKey(data.api_key)
    }
    apifetch()
  },[])

  const stripePromise = useMemo(() => {
    return apiKay ? loadStripe(apiKay) : null;
  }, [apiKay]);
  return (
    <div>
      
     <div>
     <Scroll/>
      {shouldShowNavbar && <Navbar/>}
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/register-patient" element={<PatientRegister/>}></Route>
        <Route path="/verify-email" element={<OTPVerify/>}></Route>
        <Route path="/email-verify" element={<Doctor_Verify/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/doctor-login" element={<Doctor_Login/>}></Route>
        <Route path="/loader" element={<Loader/>}></Route>
        <Route path="/doctors" element={<Doctors/>}></Route>
        <Route path="/featured-doctors" element={<All_Featured_Doctors/>}></Route>
        <Route path="/about" element={<Aboutt/>}></Route>
        <Route path="/contact" element={<Contact_us/>}></Route>
        <Route path="/forgot-password" element={<ForgotPassword/>}></Route>
        <Route path="/reset-password/:token" element={<ResetPassword/>}></Route>
        <Route path="/work" element={<WorkingHoursForm/>}></Route>
        <Route path="/become-doctor" element={<Vecome_Doctor/>}></Route>
        <Route path="/doctor_detail/:id" element={<DoctorDetail/>}></Route>
        <Route
  path="/payment/:id"
  element={
    stripePromise ? (
      <Elements stripe={stripePromise}>
        <PaymentForm />
      </Elements>
    ) : (
      <Loader /> // or show nothing or a fallback
    )
  }
/>

        {/* Doctor-Dashboard */}
        <Route element={<Doctor_Protect/>}>
        <Route path="/change-password" element={<Change_Password/>}></Route>
        <Route path="/doctor-dashboard" element={<Doctor_Dashboard/>}></Route>
        <Route path="/doctor-Profile" element={<Doctor_Profile/>}></Route>
        <Route path="/doctor-appointments" element={<Appointment_Requests/>}></Route>
        <Route path="/customer-reviews" element={<Customer_Reviews/>}></Route>
        </Route>
        {/* Doctor-Dashboard */}


        {/* Patient-Dashboard */}
        <Route element={<User_Protect/>}>
        <Route path="/my-appointments" element={<Patient_Appointments/>}></Route>
        <Route path="/profile" element={<UserProfile/>}></Route>
        </Route>



        <Route element={<Protected_Admin/>}>
        <Route path="/admin-dashboard" element={<Admin_Dashboard/>}></Route>
        <Route path="/admin-dashboard-alldoctors" element={<AllDoctors/>}></Route>
        <Route path="/admin-dashboard-appointments" element={<All_Appointments/>}></Route>
        <Route path="/admin-dashboard-patients" element={<All_Patients/>}></Route>
        <Route path="/admin-dashboard-adddoctor" element={<Add_DOctor/>}></Route>
        <Route path="/admin-dashboard-categories" element={<All_Categories/>}></Route>
        <Route path="/admin-dashboard-doctor/:id" element={<Admin_Doctor_Detail/>}></Route>
        <Route path="/admin-dashboard-userstats" element={<UserStats/>}></Route>
        <Route path="/admin-dashboard-appstat" element={<Appointment_Stats/>}></Route>
        <Route path="/admin-change-password" element={<Admin_Change_Password/>}></Route>
        <Route path="/admin-dashboard-allcontacts" element={<All_Contacts/>}></Route>
        <Route path="/admin-dashboard-reports" element={<Reports/>}></Route>
        </Route>
        

        {/* Patient-Dashboard */}
        
      </Routes>
       {shouldShowNavbar &&  <Footer/>}
      <Toaster/>
     </div>
    </div>
  )
}

export default App