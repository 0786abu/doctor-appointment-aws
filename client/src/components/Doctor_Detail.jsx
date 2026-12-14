import { Badge, Card, CardContent, IconButton, Rating, Tooltip} from "@mui/material";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Create_DOctor_Review, Fetch_Doctor_Detail } from "./redux/action/doctorAction";
import { LocationCity, Report } from "@mui/icons-material";
import { createAppointment } from "./redux/action/appointmentAction";
import Starr from "./Starr";
import toast from "react-hot-toast";
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Create_Report } from "./redux/action/contactAction";
import { Helmet } from "react-helmet";
import Loader from "./Loader";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


export default function DoctorDetail() {
  const { id } = useParams();
  const { doctor, reviewloading,doctorloading } = useSelector((state) => state.Doctor);
  const { user } = useSelector((state) => state.Auth);
  const [rating, setRating] = useState(Number)
  const [comment, setComment] = useState("")
  const { app_createloading } = useSelector((state) => state.Appointment);
  const { createreploading } = useSelector((state) => state.Contact);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    dispatch(Fetch_Doctor_Detail(id));
  }, [dispatch, id]);
  const [formData, setFormData] = useState({
    patientName: "",
    patientEmail: "",
    appointmentDate: "",
    appointmentTime: "",
    Message: "",
  });
  const [message, setMessage] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const getNextDateFromDay = (dayName) => {
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    // Get the current date
    const today = new Date();
    const currentDayIndex = today.getDay(); // 0 (Sunday) - 6 (Saturday)
    const targetDayIndex = daysOfWeek.findIndex(
      (d) => d.toLowerCase() === dayName.toLowerCase()
    );

    if (targetDayIndex === -1) return null; // If invalid day name

    // Calculate days to add
    let daysToAdd = targetDayIndex - currentDayIndex;
    if (daysToAdd <= 0) daysToAdd += 7; // Move to the next week's target day

    const nextDate = new Date();
    nextDate.setDate(today.getDate() + daysToAdd);

    // Format to DD-MM-YYYY
    const formattedDate = nextDate
      .toLocaleDateString("en-GB")
      .split("/")
      .join("-"); // "02-04-2024"

    return formattedDate;
  };
  const formatDate = (date) => {
    if (!date) return "Not provided"
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const date = getNextDateFromDay(formData.appointmentDate);
    formData.date = date;
    dispatch(createAppointment(formData, id, navigate));
    console.log(formData);
    // Here you would typically send the data to your backend
  };
  const handleReviewSubmit = (e)=>{
    e.preventDefault()
    const review = {
      rating,
      comment
    }
    dispatch(Create_DOctor_Review(review,id))
  }

  const handleCreateReport = (e)=>{
    e.preventDefault()
    dispatch(Create_Report(doctor?._id,message,handleClose))
  }

  const doctorNotCreateReview = (e)=>{
    e.preventDefault()
    toast.error("Doctor Not Create Review")
  }

  const selectedDay = doctor?.workDay.find(
    (day) => day.day === formData.appointmentDate
  );
  const workingHours = selectedDay ? selectedDay.workingHours : [];

  return (
    <div>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h2">
            Note: <p className="text-sm font-sans font-[350]">If you not maked appointment with this doctor then you can't report on this doctor</p>
            </Typography>
            <Typography id="transition-modal-description" sx={{ mt: 2 }}>
              <form onSubmit={handleCreateReport}>
                <textarea type="text" name="message" placeholder="Enter Issue/Problem" value={message} onChange={(e)=>setMessage(e.target.value)} className="w-full outline-none border border-gray-200 rounded-sm min-h-20 p-2 mb-2"/>
                <Button variant="contained" type="submit">{createreploading ? "Submit...":"Submit"}</Button>
              </form>
            </Typography>
          </Box>
        </Fade>
      </Modal>
      <Helmet>
  <title>{` ${doctor?.name} | ${doctor?.type} - Medicare Hub`}</title>
  <meta 
    name="description" 
    content={`Book an appointment with Dr. ${doctor?.name}, expert in ${doctor?.type}. View profile, reviews, and availability.`} 
  />
  <meta 
    name="keywords" 
    content={`${doctor?.name}, ${doctor?.type}, Medicare Doctor, Book Doctor, Online Consultation`} 
  />
</Helmet>
    {doctorloading ? <Loader vh={60}/>:(
       <div>
       <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
          <img
            src="/images/doctor_detail_banner.jpg"
            className=" h-[300px] w-full object-cover"
            alt=""
          />
          <div className=" z-20 absolute top-[50%] left-[50%] -translate-y-[50%] -translate-x-[50%]">
            <h2 className=" text-center text-white font-bold text-4xl">
              {doctor?.type}
            </h2>
          </div>
        </div>
        <div className="container mx-auto px-2 sm:px-4 py-8 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Doctor Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Doctor Profile Card */}
              <Card className="overflow-hidden relative">
                <div className=" absolute top-2 right-2">
                <Tooltip title="Report Doctor">
        <IconButton onClick={handleOpen}>
          <Report />
        </IconButton>
      </Tooltip>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6">
                  <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                    <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-lg">
                      <img
                        src={doctor?.profile || "/placeholder.svg"}
                        alt={doctor?.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                        <h1 className="text-3xl font-bold text-gray-800">
                          {doctor?.name}
                        </h1>
                        {doctor?.featured && (
                          <Badge className="bg-blue-500 px-2 py-1 text-white rounded-xs hover:bg-blue-600 w-fit mx-auto md:mx-0">
                            Featured
                          </Badge>
                        )}
                      </div>
                      {doctor?.numOfReviews===0 ? (
                        <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                        <Starr stars={doctor?.rating}/> {doctor?.rating}
                         <span className="text-gray-500 ml-2">(No reviews yet)</span>
                       </div>
                      ):(
                        <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                        <Starr stars={doctor?.rating}/> {doctor?.rating}
                         <span className="text-gray-500 ml-2">({doctor?.numOfReviews} reviews)</span>
                       </div>
                      )}
                      <div>
                        <p
                          className={
                            doctor?.available === true
                              ? "text-green-500"
                              : "text-red-500"
                          }
                        >
                          {doctor?.available === true
                            ? "Available"
                            : "Not Available"}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Badge variant="outline" className="flex gap-1 py-1.5">
                            ${doctor?.fees} Consultation Fee
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
              <div className=" mt-10">
                <h2 className=" text-2xl font-sans font-bold">About Doctor</h2>
                <p className="text-base mt-4 font-sans font-[300]">
                  {doctor?.about}
                </p>
                <div className=" mt-6 space-y-2">
                  <div className=" flex items-center gap-2">
                    <span className=" text-base font-sans font-bold">
                      Doctor Type:
                    </span>
                    <span className=" text-sm font-sans font-[300]">
                      {doctor?.type}
                    </span>
                  </div>
                  <div className=" flex items-center gap-2">
                    <span className=" text-base font-sans font-bold">
                      Speciality:
                    </span>
                    <span className=" text-sm font-sans font-[300]">
                      {doctor?.speciality}
                    </span>
                  </div>
                  <div className=" flex items-center gap-2">
                    <span>
                      <LocationCity />
                    </span>
                    <span>{doctor?.city}</span>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Right Column - Booking */}
            <div className="space-y-6 sticky top-20">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Working Hours</h2>
                  <div className="space-y-3">
                    {doctor?.workDay.map((day, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center pb-2 border-b border-gray-100"
                      >
                        <span className="font-medium">{day.day}</span>
                        {day.open === false ? (
                          <span className="font-medium text-red-500">
                            unAvailable
                          </span>
                        ) : (
                          <span className="font-medium">
                            {day.workingHours[0]} -{" "}
                            {day.workingHours[day.workingHours.length - 1]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
                  <div className=" space-y-2">
                    <p>{doctor?.phone}</p>
                    <p>{doctor?.address}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
  
          <div className="appointment-form mt-10">
            <div className="w-full mx-auto px-2 shadow-lg border border-gray-200 bg-white rounded-lg">
              <div className="p-8">
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-[#0f172a] mb-2">
                    Make An Appointment
                  </h1>
                  <p className="text-gray-600">
                    Get in touch with us to see how we can help you with your
                    Problems.
                  </p>
                </div>
  
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-[#0f172a] font-medium block"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="patientName"
                        type="text"
                        placeholder="Name"
                        value={formData.patientName}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
  
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-[#0f172a] font-medium block"
                      >
                        Your Email
                      </label>
                      <input
                        id="email"
                        name="patientEmail"
                        type="email"
                        placeholder="Email"
                        value={formData.patientEmail}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="department"
                        className="text-[#0f172a] font-medium block"
                      >
                        Select Day
                      </label>
                      <div className="relative">
                        <select
                          id="department"
                          name="appointmentDate"
                          onChange={handleChange}
                          value={formData.appointmentDate}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                        >
                          <option>Select Day</option>
                          {doctor?.workDay.map((dept, index) => (
                            <option key={index} value={dept.day}>
                              {dept.day}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
  
                    <div className="space-y-2">
                      <label
                        htmlFor="workingHour"
                        className="text-[#0f172a] font-medium block"
                      >
                        Select Working Hour
                      </label>
                      <div className="relative">
                        <select
                          id="workingHour"
                          name="appointmentTime"
                          value={formData.appointmentTime}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                        >
                          <option>Select Working Hour</option>
                          {workingHours.length > 0 ? (
                            workingHours.map((hour, index) => (
                              <option key={index} value={hour}>
                                {hour}
                              </option>
                            ))
                          ) : (
                            <option value="">No working hours available</option>
                          )}
                        </select>
                      </div>
                    </div>
                  </div>
  
                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-[#0f172a] font-medium block"
                    >
                      Say Details About Your Problem
                    </label>
                    <textarea
                      id="message"
                      name="Message"
                      placeholder="Message.."
                      value={formData.Message}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[150px]"
                    ></textarea>
                  </div>
  
                  <div className="flex justify-center mt-6">
                    <button
                      type="submit"
                      className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-medium px-8 py-2 rounded-full transition-colors"
                    >
                      {app_createloading ? (
                        <>
                          Make Appointment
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
                        "Make Appointment"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
  
          <div className="comments-wrapperr mt-4">
            <div className="sub-wrapper bg-[#F2F6F7] p-4 md:p-8">
              <h2 className=" text-2xl font-[800] font-sans">Add Reviews</h2>
  
              <form className="formm mt-8 space-y-6" onSubmit={user?.role==="doctor" ? doctorNotCreateReview : handleReviewSubmit}>
                <div className=" mt-4 flex justify-start gap-4 items-center">
                  <h2 className=" text-xl font-[700] font-sans">
                    Your Rating :{" "}
                  </h2>
                  <span className=" mt-3">
                    <Rating value={rating} onChange={(e)=>setRating(e.target.value)} sx={{ fontSize: "20px" }} />
                  </span>
                </div>
                <div className="style">
                  <textarea
                    className=" min-h-[100px] w-full bg-white p-4 focus:border-gray-200 outline-none focus:border-2"
                    name="comment"
                    id=""
                    onChange={(e)=>setComment(e.target.value)}
                    value={comment}
                    placeholder=" Type Here..."
                  ></textarea>
                </div>
                <div className=" mt-8 space-x-2 flex items-center">
                  <input type="checkbox" name="" id="" />
                  <label id="save"
                    className=" text-gray-500 font-[350] font-sans"
                  >
                    Save my name, email, and website in this browser for the next
                    time I comment.
                  </label>
                </div>
                <button
                  type="submit"
                  className=" px-6 py-2 z-50 before:duration-300 overflow-hidden after:duration-300 transition-all after:-z-10 before:-z-10 hover:before:right-[-100%] hover:after:left-0  text-white relative before:bg-[#ff5a3c] before:absolute before:top-0 before:bottom-0 before:right-0 after:absolute after:top-0 after:bottom-0 after:left-[-100%] after:w-full after:h-full after:bg-black before:w-full before:h-full mt-6"
                >
                {reviewloading ? (
                  <div>
                      Submit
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
        </div>
  
                ):(
                  "Submit"
                )}
                </button>
              </form>
            </div>
          </div>
          {doctor?.numOfReviews===0 ? (
            <div className=" text-center mt-10">
              <h2 className=" text-2xl lg:text-4xl font-bold font-sans">No Reviews Yet</h2>
            </div>
  
          ):(
            <div className="reviews">
            <div className="w-full mx-auto py-8 px-4">
              <div className="border-l-4 border-red-500 pl-4 mb-6">
                <h2 className="text-2xl font-bold text-black">
                  Customer reviews
                </h2>
              </div>
  
              <div className="mb-8 flex items-center">
                <Starr stars={doctor?.rating}/> {doctor?.rating}
                <span className="ml-2 text-yellow-500">
                  ({doctor?.numOfReviews} reviews)
                </span>
              </div>
  
              <div className="space-y-10">
                {doctor?.reviews?.map((review) => (
                  <div key={review.id} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 border border-gray-400 bg-pink-200 text-white font-bold rounded-full flex justify-center items-center overflow-hidden">
                        {review.profile ? (
                          <img src={review.profile} className="w-full h-full object-cover" alt="" />
                        ):(
                          <p>{review.name[0]}</p>
                        )}
                       
                      </div>
                    </div>
  
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-black mb-1">
                        {review.name}
                      </h3>
  
                      <div className="flex mb-2">
                        <Starr stars={review.rating}/>
                      </div>
  
                      <p className="text-black mb-1">{review.comment}</p>
  
                      <div className="text-right">
                        <span className="inline-block rounded-full border border-gray-200 px-4 py-1 text-sm text-gray-500">
                          {formatDate(review.date)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          )}
        </div>
       </div>
    )}
    </div>
  );
}
