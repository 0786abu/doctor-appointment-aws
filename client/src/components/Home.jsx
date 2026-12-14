import React, { useEffect } from 'react'
import StatsSection from './home/Hero_Stated'
import CategorySlider from './home/Categories';
import About from './home/About';
import HowItWorks from './home/How_It_Work';
import Our_Specialist from './home/Our_Specialist';
import FeaturedDoctors from './home/Featured_Doctors';
import TestimonialSlider from './home/Testimonial';
import BlogSection from './home/Blog_Section';
import { useDispatch, useSelector } from 'react-redux';
import { Fetch_Featured_Doctors } from './redux/action/doctorAction';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Star, Users, ArrowRight } from "lucide-react"
import { Button } from '@mui/material';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet';
// import Cookies from 'js-cookie';


const Home = () => {
  const {user} = useSelector((state)=>state.Auth);
 useEffect(()=>{
  if(user){
    if(user?.role==="doctor"){
      if(user?.isLaunched===false){
        toast("you are still not confirmed by medicare team")
      }
    }
  }
 },[user])
 
  const {featureddoctors,doctorloading} = useSelector((state)=>state.Doctor);
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(Fetch_Featured_Doctors())
  },[dispatch])
  
  return (
    <div>
      <Helmet>
        <title>Medicare Hub</title>
        <meta name="description" content="Medicare Hub connects patients with doctors for easy appointment booking, health record management, and streamlined doctor-patient interaction." />
        <meta name="keyword" content="Explore Doctors, Visit doctor profile, Make Appointment, and Get Solution"/>
      </Helmet>
      <div>
          {/* <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24"> */}
          <div className="w-full overflow-hidden">
      {/* Hero Section with animated gradient background */}
      <section className="relative min-h-[90vh] w-full overflow-hidden gradient-background">
        <div className="circle-1"></div>
        <div className="circle-2"></div>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="animate-blob absolute -top-4 -left-48 h-96 w-96 rounded-full bg-purple-200 opacity-30 blur-3xl"></div>
          <div className="animate-blob animation-delay-2000 absolute top-60 -right-48 h-96 w-96 rounded-full bg-cyan-200 opacity-30 blur-3xl"></div>
          <div className="animate-blob animation-delay-4000 absolute -bottom-32 left-40 h-96 w-96 rounded-full bg-emerald-200 opacity-30 blur-3xl"></div>
        </div>

        <div className="container max-w-7xl relative mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left Content */}
            <div className="flex flex-col space-y-8">
              <div className="space-y-4">
                <div className="mb-2 inline-flex items-center rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-700 transition-colors hover:bg-purple-200">
                  Healthcare Made Simple
                </div>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-purple-600 md:text-5xl lg:text-6xl">
                  Book Your Doctor Appointment
                </h1>
                <p className="max-w-xl text-lg text-gray-600">
                  Find and schedule appointments with qualified healthcare professionals. Our easy-to-use booking system
                  helps you manage your healthcare needs efficiently.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Users size={18} className="text-purple-500" />
                  <span>5,000+ Appointments</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={18} className="text-purple-500" />
                  <span>Same-day Available</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={18} className="text-purple-500" />
                  <span>24/7 Support</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link to="/doctors">
                <Button variant='contained' size="lg" sx={{background:"#9810fa"}} >
                  Find Doctor
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                </Link>
                <a href="#featured">
                <Button variant='contained' size="lg" sx={{background:"#9810fa"}}>
                  Featured Doctors
                </Button>
                </a>
              </div>

              <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
                <div className="flex -space-x-2">
                  {["/images/app-1.webp","/images/app-2.webp","/images/app-3.webp"].map((i) => (
                    <div key={i} className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white">
                      <img
                        src={i}
                        alt={`Doctor ${i}`}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">Trusted by thousands of patients</p>
                </div>
              </div>
            </div>

            {/* Right Content - Illustration */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-2xl bg-white p-1 shadow-xl transition-all duration-300 hover:shadow-2xl sm:p-2">
                <div className="aspect-[4/3] overflow-hidden rounded-lg">
                  <img
                    src="https://i2.wp.com/www.columbusmanagement.com/Assets/CEN/Content/Content_Article/health-care-01.jpg"
                    alt="Healthcare professionals"
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-xl bg-white p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-green-100 p-2">
                      <Calendar className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-500">Next Available</p>
                      <p className="font-medium text-gray-900">Today, 2:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="h-auto w-full">
            <path
              fill="#ffffff"
              fillOpacity="1"
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>
    </div>

    <About/>
    <StatsSection/>
    <div className=' my-10'>
        <CategorySlider/>
    </div>
    <div id="featured">
    <FeaturedDoctors doctors={featureddoctors} loading={doctorloading}/>
    </div>

    <HowItWorks/>
    <Our_Specialist/>
    <TestimonialSlider/>
    <BlogSection/>
      </div>
    </div>
  )
}

export default Home