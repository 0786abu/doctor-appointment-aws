import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  PatientAppointments,
  PatientCancelAppointment,
  PatientDeleteAppointment,
} from "./redux/action/appointmentAction";
import { Button } from "@mui/material";
import Loader from "./Loader";
import { Link } from "react-router-dom";
import { Payment } from "@mui/icons-material";

const Patient_Appointments = () => {
  const { appointments, appointmentloading, deleteloading,cancelloading } = useSelector(
    (state) => state.Appointment
  );
  const dispatch = useDispatch();
  const [payButton, setPayButton] = useState(false);
  const [itemid, setItemid] = useState("");

  useEffect(() => {
    dispatch(PatientAppointments());
  }, [dispatch]);

  const handlePayButton = (id) => {
    setPayButton(!payButton);
    setItemid(id);
  };
  const handleDelete = (id) => {
    setItemid(id);
    dispatch(PatientDeleteAppointment(id));
  };
  const handleCancel = (id) => {
    setItemid(id);
    dispatch(PatientCancelAppointment(id));
  };
  const stripeMake = (amount) => {
    localStorage.setItem("amount", JSON.stringify(amount));
  };
  return (
    <div>
      <div className="wrapper min-h-screen">
        <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
          <img
            src="/images/appointment-banner.jpg"
            className=" h-[250px] w-full object-cover"
            alt=""
          />
        </div>

        {appointmentloading ? (
          <Loader vh={50} />
        ) : (
          <div>
            {appointments?.length===0 ? (<div className=" flex justify-center items-center h-[60vh]">
                  <h2 className="text-xl font-semibold text-center text-gray-400">No appointments found.</h2>
            </div>
            ):appointments?.map((item) => {
              return (
                <div
                  key={item._id}
                  className="appintments border-b py-4 border-gray-400 pb-2 max-sm:flex-col max-sm:gap-4 flex justify-between items-center mx-10 mt-4 overflow-auto"
                >
                  <div className="doctorInfo flex justify-start max-md:items-start items-center gap-2">
                    <div className="img">
                      <Link to={`/doctor_detail/${item.doctorInfo.doctorId}`}>
                        <img
                          src={item.doctorInfo.profile}
                          className="h-[150px] w-[150px] md:h-[200px] max-sm:hidden md:w-[200px] object-cover rounded-md"
                          alt=""
                        />
                      </Link>
                    </div>
                    <div className="detail space-y-1.5">
                      <h3 className=" text-xl font-sans font-bold">
                        {item.doctorInfo.doctorName}
                      </h3>
                      <p className=" font-sans font-[350]">
                        {item.doctorInfo.doctorEmail}
                      </p>
                      <p className=" font-sans font-[350]">${item.amount}</p>
                      <div className=" flex items-center gap-2">
                        <span className=" font-sans font-bold">Day: </span>{" "}
                        <span>{item.appointmentDate}</span>
                      </div>
                      <div className=" flex items-center gap-2">
                        <span className=" font-sans font-bold">Time: </span>{" "}
                        <span>{item.appointmentTime}</span>
                      </div>
                      <div className=" flex items-center gap-2">
                        <span className=" font-sans font-bold">Date: </span>{" "}
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="paymentInfo max-sm:w-full">
                    {item.isCompleted===true ? (
                        <Button variant="contained" disabled sx={{width:"100%"}}>Completed</Button>
                    ):item.isCanceled === true ? (
                      <div>
                        <Button variant="contained" disabled>
                          Canceled
                        </Button>
                      </div>
                    ) : (
                      <div className=" flex flex-col gap-2">
                        {item.paymentInfo === false ? (
                          <div
                            className=" relative"
                            onClick={() => handlePayButton(item._id)}
                          >
                            <Button
                              variant="contained"
                              sx={{ background: "green" }}
                            >
                              Pay Online
                            </Button>
                            {item._id === itemid && (
                              <div
                                className={`absolute opacity-0 -top-6 ${
                                  payButton ? "-top-10 opacity-100" : ""
                                } duration-300 transition-all w-auto`}
                              >
                                <Link to={`/payment/${item._id}`}>
                                  <Button
                                    variant="outlined"
                                    onClick={() => stripeMake(item.amount)}
                                  >
                                    <Payment /> Stripe
                                  </Button>
                                </Link>
                              </div>
                            )}
                          </div>
                        ) : (
                          <Button variant="contained" disabled>
                            Paid
                          </Button>
                        )}
                        {item.isCanceled === false && (
                          <Button
                            onClick={() => handleCancel(item._id)}
                            variant="contained"
                            sx={{ background: "orange" }}
                          >
                            {item._id === itemid && cancelloading ? (
                              <>
                                Cancel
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
                              "Cancel"
                            )}
                          </Button>
                        )}
                      </div>
                    )}
                    <Button
                      onClick={() => handleDelete(item._id)}
                      variant="contained"
                      sx={{
                        background: "red",
                        marginTop: "8px",
                        width: "100%",
                      }}
                    >
                      {(item._id === itemid && deleteloading) ? (
                        <>
                          Delete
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
                        "Delete"
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Patient_Appointments;
