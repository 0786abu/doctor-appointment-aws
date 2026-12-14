import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router-dom";

const User_Protect = () => {
  const {user} = useSelector((state)=>state.Auth);
  return (user && user.role==="user") ? <Outlet /> : <Navigate to="/" />
}

export default User_Protect
