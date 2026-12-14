import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Forgot_Passwordd } from "../redux/action/authAction";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const {createloading} = useSelector((state)=>state.Auth);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(Forgot_Passwordd(email));
    // Add your API call here
  };

  return (
    <div className="min-h-screen flex items-center bg-white justify-center gradient-background px-4">
        <div className="circle-1"></div>
        <div className="circle-2"></div>
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-2">Forgot Password</h2>
        <p className="text-sm text-center text-gray-600 mb-6">Enter your email to reset your password</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="you@example.com"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
          >
            {createloading ? "Send Reset Link...":"Send Reset Link"}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link to="/login" className="text-sm text-blue-600 hover:underline">Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
