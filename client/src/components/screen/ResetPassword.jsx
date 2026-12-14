import { EyeIcon, EyeOff } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Reset_Passwordd } from "../redux/action/authAction";
// import { FiEye, FiEyeOff } from "react-icons/fi";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const {token} = useParams();
  const {createloading} = useSelector((state)=>state.Auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(Reset_Passwordd(password,token,navigate))
  };

  return (
    <div className="min-h-screen z-50 flex items-center justify-center gradient-background px-4">
        <div className="circle-1"></div>
        <div className="circle-2"></div>
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-indigo-700 mb-2">Reset Your Password</h2>
        <p className="text-sm text-center text-gray-600 mb-6">Set a strong and secure password</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400"
              placeholder="********"
            />
            <button
              type="button"
              className="absolute right-3 top-9 text-gray-500"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <EyeOff /> : <EyeIcon />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-300"
          >
            {createloading ? "Reset Password...":"Reset Password"}
          </button>
        </form>

        <div className="text-center mt-6">
          <a href="/login" className="text-sm text-indigo-600 hover:underline">Back to Login</a>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
