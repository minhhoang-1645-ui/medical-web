import React, { useState, useContext } from "react";
import { Link,useNavigate} from "react-router";
import video from "../../../assets/doro.mp4";
import logo from "../../../assets/logo-health.png";
import { FaUserShield } from "react-icons/fa";
import { BsFillShieldLockFill } from "react-icons/bs";
import { AiOutlineSwapRight } from "react-icons/ai";
import axios from "axios";
import { AuthContext } from "../../../Context/AuthContext";

const Login = () => {
  // This is a placeholder for the login status message
 
      const [username, setUsername] = useState("");
      const [password, setPassword] = useState("");
      const [error, setError] = useState("");
      const navigate = useNavigate();
      const { login } = useContext(AuthContext);


      const handleLogin = async (e) => {
        e.preventDefault();
        try {
          const response = await axios.post("http://localhost:4000/login", {
            username,
            password,
          });
          console.log("Response from server:", response.data);
          if (response.data.token) { // <-- FIXED LOGIC
              login(response.data.token);
              navigate("/dashboard");
          } else {
            setError(response.data.message);
          }
        } catch (err) {
          setError("An error occurred while logging in.");
        }
  };


  return (
    <div className="flex flex-col md:flex-col w-full h-screen m-auto bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="h-[75vh] w-full md:w-[60%] m-auto rounded-xl bg-slate-200 flex items-center justify-between p-4 md:p-0 ">
        <div className="flex basis-1/2  h-full px-6 text-center justify-center flex-col  rounded-xl overflow-hidden relative">
          <video
            className="h-full w-full absolute -top-0 -left-0  rounded-xl object-cover"
            src={video}
            autoPlay
            muted
            loop
          />

          <div className="relative ">
            <h2 className="text-4xl font-extrabold text-white">
              Welcome to Hoang Khang Gayyy
            </h2>
            <p className="mt-3 font-normal text-white">Please login to continue</p>
          </div>

          <div className=" absolute bottom-[10px] px-4 h-[60px] inset-x-[10px]  bg-white/38 flex items-center justify-between backdrop-filter backdrop-blur-sm rounded-lg">
            <span className="font-normal text-greyText">
              Don't have an account?
            </span>
              <Link to="/register" className="text-primaryColor font-medium ">
                <button className=" outline-none cursor-pointer rounded-lg bg-amber-50 py-2 px-3 text-blue-300 font-bold hover:text-black hover:bg-indigo-300 transition-colors duration-200">
                  Sign Up
                </button>
              </Link>
          </div>
        </div>

        <div className=" flex items-center flex-basis-1/2 mx-auto flex-col gap-2 -translate-y-4 ">
          <div className="flex flex-col items-center py-2">
            <img src={logo} alt="Logo" className="w-[120px] h-[120px]  object-contain" />
            <h3 className="text-3xl font-semibold text-black ">
              Welcome to my channel
            </h3>
          </div>

          <form onSubmit={handleLogin} className="form grid items-center gap-3 w-full px-4 py-6 rounded-lg shadow-md">
            <span className="block bg-red-500 text-white p-[10px] text-center rounded-[3px] shadow-md">Login Status will go here</span>
            <div className=" gap-2">
              <label htmlFor="username" className="text-black font-normal text-sm  block py-2 px-0 ">
                Username
              </label>
              <div className=" flex items-center bg-white rounded-md px-3 py-3 gap-0.5  w-full">
                <FaUserShield className="cursor-pointer text-gray-500 text-lg" />
                <input
                  type="text"
                  id="username"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className=" bg-transparent ml-2 outline-none w-full  text-gray-600 text-sm "
                />
              </div>
            </div>

             <div className=" gap-2 ">
              <label htmlFor="username" className="text-black font-normal text-sm  block py-2 px-0 ">
                Password
              </label>
              <div className=" flex items-center bg-white rounded-md px-3 py-3 gap-0.5  w-full">
                <BsFillShieldLockFill className="cursor-pointer text-gray-500 text-lg" />
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className=" bg-transparent ml-2 outline-none w-full text-gray-600 text-sm "
                />
              </div>

            </div>
            <button
              type="submit"
              className="group flex items-center justify-center border-none outline-none cursor-pointer rounded-lg py-2 px-4 bg-cyan-500 text-white hover:text-lime-400 hover:bg-lime-100 transition-colors duration-200"
            >
              <span className=" text-[18px] transition duration-300 ease-in-out "> Login </span>
              <AiOutlineSwapRight className="text-[25px] transition-transform duration-300 group-hover:translate-x-1 ml-2" />
            </button>

            <span className="text-sm text-black text-center "> Don't have an account? {" "}

              <Link to="/forgot-password" className="text-decoration:underline cursor-pointer text-blue-500 ">
                Forgot Password?
              </Link>
            </span>
            {error && <span className="text-red-500 text-sm">{error}</span>}
          </form>
        </div>
      </div>
    </div>
  );
};
export default Login;
