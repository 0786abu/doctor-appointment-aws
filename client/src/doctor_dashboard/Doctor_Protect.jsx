import { useSelector } from "react-redux"
import { Fetch_Doctor_Profile } from "../components/redux/action/doctorAction";
import { Navigate, Outlet } from "react-router-dom";

const Doctor_Protect = () => {
  const {user} = useSelector((state)=>state.Auth);
  return (user && user.role==="doctor") ? <Outlet/> : <Navigate to="/" />
}

export default Doctor_Protect
