import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router-dom";

const Protected_Admin = () => {
    const {user} = useSelector((state)=>state.Auth);
  return user?.role==="admin" ? <Outlet /> : <Navigate to="/"/>
}

export default Protected_Admin
