import { useState } from 'react';
import Button from '@mui/material/Button';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { UserLogin } from '../redux/action/authAction';

const Login = () => {
  const [login, setLogin] = useState({
    email: '',
    password: '',
  })
  const {createloading} = useSelector((state)=>state.Auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(UserLogin(login,navigate))
  };

  return (
    <div>
      <div className="wrapper flex mb-28 justify-center my-20 items-center min-h-[85vh]">
        <div className="font-[sans-serif] max-md:mr-2 max-md:ml-2 max-w-6xl mx-auto relative bg-white shadow-[0_2px_10px_-3px_rgba(6,81,237,0.3)] rounded-3xl overflow-hidden mt-4">
          <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#2f1cdc]" />
          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-[#2f1cdc]" />
          <div className="grid md:grid-cols-2 place-items-center gap-6 py-8 px-6">
            <div className="text-center flex flex-col items-center justify-center">
              <img src="/images/signup.gif" className="shrink-0" alt="Logo" />
            </div>
          <form onSubmit={handleSubmit} className="rounded-tl-3xl rounded-bl-3xl">
  <h2 className="text-2xl text-[#2f1cdc] font-bold text-center mb-6">Login</h2>
  <div className="max-w-md mx-auto space-y-4 relative">
    <input
      type="text"
      name="email"
      value={login.email}
      onChange={(e) => setLogin({...login, email: e.target.value})}
      placeholder="Email"
      className="w-full bg-gray-100 rounded-md py-3 px-4 text-sm outline-blue-600 focus-within:bg-transparent"
    />
    <input
      type="password"
      name="password"
      value={login.password}
      onChange={(e) => setLogin({...login, password: e.target.value})}
      placeholder="Enter Password"
      className="w-full bg-gray-100 rounded-md py-3 px-4 text-sm outline-blue-600 focus-within:bg-transparent"
    />
    <Button
      variant="contained"
      type="submit"
      sx={{ background: "##2f1cdc" }}
      className="w-full"
      disabled={createloading}
    >
      {createloading ? (
      <>
       Login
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
      ):"Login"}
    </Button>
  </div>
  <div className="flex justify-end my-2">
              <Link to="/doctor-login" className="text-blue-500 hover:underline text-sm">
                Are you a Doctor?
              </Link>
            </div>
  <div className="flex items-center justify-end">
                  <p>If you don't have any account!</p>
                  <Link to="/register-patient" className="text-[#2f1cdc] ml-2 hover:underline hover:underline-offset-2">
                    Register
                  </Link>
                </div>
                <Link to="/forgot-password" className="text-[#2f1cdc] ml-2 hover:underline hover:underline-offset-2"><p className='mb-6'>Forget Password</p></Link>
</form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;