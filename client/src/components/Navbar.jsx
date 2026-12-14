import { useState, useRef, useEffect } from "react"
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X, ChevronDown, User } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "@mui/material"
import { useDispatch, useSelector } from "react-redux"
import { LogOut } from "./redux/action/authAction"



const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const navRef = useRef(null)
  const [navbarset, setNavbarset] = useState(false)
  const {user,createloading} = useSelector((state)=>state.Auth);
  const dispatch = useDispatch();
  const pathName = useLocation()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null)
        setIsProfileOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  useEffect(() => {
      const showStyle = () => {
        if (window.scrollY >= 140) {
          setNavbarset(true);
        } else {
          setNavbarset(false);
        }
      };
      
  
      window.addEventListener("scroll", showStyle);
  
      // Cleanup the event listener on component unmount
      return () => {
        window.removeEventListener("scroll", showStyle);
      };
    }, []);

    const handlelogout = ()=>{
      dispatch(LogOut())
    }

    const menuItems = [
      { title: "Home", href: "/" },
      { title: "Doctors", href: "/doctors" },
      { title: "About", href: "/about" },
      // {
      //   title: "Services",
      //   href: "/services",
      //   submenu: [
      //     { title: "Web Development", href: "/services/web-development" },
      //     { title: "Mobile Development", href: "/services/mobile-development" },
      //     { title: "UI/UX Design", href: "/services/ui-ux-design" },
      //   ],
      // },
      { title: "Contact", href: "/contact" },
      // ...(user?.role === "admin" ? [] : [{ title: "Become Doctor", href: "/become-doctor" }]),
    ]

  return (
    <nav className={`${navbarset ? "bg-white shadow-md":"bg-transparent"} ${pathName.pa === "/profile" && "bg-black"} z-[100] w-full fixed top-0 left-0 right-0`} ref={navRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-indigo-600">
              <img src="/images/logo.png" alt="logo" className=" bg-white px-2 py-1 max-sm:w-[80%] rounded-md" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center justify-center flex-1">
            {menuItems.map((item) => (
              <div key={item.title} className="relative">
                <button
                  className={`px-3 py-2 rounded-md text-sm font-medium ${pathName.pathname==="/" ? "text-black" : (navbarset ? "text-black":"text-white")} transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                  onClick={() => setOpenDropdown(openDropdown === item.title ? null : item.title)}
                >
                  <Link to={item.href}>{item.title}</Link>
                  {item.submenu && (
                    <ChevronDown
                      className={`inline-block ml-1 w-4 h-4 transition-transform duration-200 ${openDropdown === item.title ? "rotate-180" : ""}`}
                    />
                  )}
                </button>
                {item.submenu && (
                  <AnimatePresence>
                    {openDropdown === item.title && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5"
                      >
                        <div className="py-1">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.title}
                              to={subitem.href}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              onClick={() => setOpenDropdown(null)}
                            >
                              {subitem.title}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Right side: Mobile menu button and Profile Dropdown */}
          <div className="flex items-center">
            {/* Mobile menu button */}
            

            {/* Profile Dropdown */}
            <div className="relative">
              {/* <div className=" flex items-center gap-2"> */}
             
             {user ? (
               <button
               onClick={() => setIsProfileOpen(!isProfileOpen)}
               className={`flex items-center justify-center p-2 rounded-full ${pathName.pathname==="/" ? "text-black" : (navbarset ? "text-black":"text-white")} hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
             >
               <User className="h-6 w-6" />
             </button>
             ):(
              <div className=" max-sm:hidden flex items-center gap-2">
                <Link to="/become-doctor">
              <Button variant="contained" sx={{fontSize:"12px"}}>Become Doctor</Button>
              </Link>
              <Link to="/register-patient">
              <Button variant="contained" sx={{fontSize:"12px"}}>Sign Up</Button>
              </Link>
              </div>
             )}
              {/* </div> */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white border border-gray-200"
                  >
                    <div className="py-1">
                      {user?.role==="admin" ? (
                         <Link to="/admin-dashboard" onClick={() => setIsProfileOpen(!isProfileOpen)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                         Admin Dashboard
                       </Link>
                      ):user?.role==="doctor" ? (
                        <Link to="/doctor-dashboard" onClick={() => setIsProfileOpen(!isProfileOpen)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Doctor Dashboard
                      </Link>
                      ):(
                      <Link to="/profile" onClick={() => setIsProfileOpen(!isProfileOpen)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Your Profile
                      </Link>
                      )}
                      {user?.role==="user" && (
                        <Link to="/my-appointments" onClick={() => setIsProfileOpen(!isProfileOpen)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        My Appointments
                      </Link>
                      )}
                      <button onClick={handlelogout} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                       {createloading ? (
                        <>
                         Sign out
                        <svg
                         xmlns="http://www.w3.org/2000/svg"
                         width="18px"
                         fill="#fff"
                         className="ml-2 inline animate-spin"
                         viewBox="0 0 24 24"
                       >
                         <path
                           d="M12 22c5.421 0 10-4.579 10-10h-2c0 4.337-3.663 8-8 8s-8-3.663-8-8c0-4.336 3.663-8 8-8V2C6.579 2 2 6.58 2 12c0 5.421 4.57910 10 10z"
                           data-original="#000000"
                         />
                       </svg>
                        </>
                       ):"Sign out"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="md:hidden mr-2">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
              >
                {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {menuItems.map((item) => (
                <div key={item.title}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.title ? null : item.title)}
                    className="flex justify-between items-center w-full px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-100"
                  >
                    <Link to={item.href} onClick={() => setIsOpen(!isOpen)}>{item.title}</Link>
                    {item.submenu && (
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${openDropdown === item.title ? "rotate-180" : ""}`}
                      />
                    )}
                  </button>
                  {item.submenu && (
                    <AnimatePresence>
                      {openDropdown === item.title && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="pl-4 space-y-1"
                        >
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.title}
                              to={subitem.href}
                              className="block px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-indigo-600 hover:bg-gray-100"
                              onClick={() => {
                                setOpenDropdown(null)
                                setIsOpen(false)
                              }}
                            >
                              {subitem.title}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
              <div className=" space-y-2">
                <Link to="/become-doctor">
              <Button variant="contained" sx={{width:"100%",marginY:"6px"}}>Become Doctor</Button>
              </Link>
              <Link to="/register-patient">
              <Button variant="contained" sx={{width:"100%",marginY:"6px"}}>Sign Up</Button>
              </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar

