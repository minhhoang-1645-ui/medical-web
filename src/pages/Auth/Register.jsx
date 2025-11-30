import React from "react";
import { Link } from "react-router";
import video from "../../assets/doro.mp4";
import logo from "../../assets/logo-health.png";
import { FaUserShield } from "react-icons/fa";
import { BsFillShieldLockFill } from "react-icons/bs";
import { AiOutlineSwapRight } from "react-icons/ai";
import { MdEmail } from "react-icons/md"; 
import { FaUser } from "react-icons/fa";

const Register = () => {
  return (
    <div className="flex flex-col md:flex-row w-full h-screen m-auto bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="h-[75vh] w-full md:w-[60%] md:h-[75vh] m-auto rounded-xl bg-slate-200 flex items-center justify-between p-4 md:p-0 ">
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
            <p className="mt-3 font-normal text-white">Please Register to continue</p>
          </div>

          <div className=" absolute bottom-[10px] px-4 h-[60px]  inset-x-[10px]  bg-white/38 flex items-center justify-between backdrop-filter backdrop-blur-sm rounded-lg">
            <span className="font-normal text-greyText">
              Have an account?
            </span>
              <Link to="/login" className="text-primaryColor font-medium ">
                <button className=" outline-none cursor-pointer rounded-lg bg-amber-50 py-2 px-3 text-blue-300 font-bold hover:text-black hover:bg-indigo-300 transition-colors duration-200">
                  Sign In
                </button>
              </Link>
          </div>
        </div>

        <div className=" flex items-center  mx-auto  flex-col -translate-y-4 ">
        

          <form action="" className="form grid items-center gap-0.5 w-full px-4 py-6  rounded-lg shadow-md">
            
           
            <div className=" gap-1">
              <label htmlFor="fullname" className="text-black font-normal text-sm  block py-2 px-0 ">
                FullName
              </label>
              <div className=" flex items-center bg-white rounded-md px-3 py-3 gap-0.5  w-full">
                <FaUser  className="cursor-pointer text-gray-500 text-lg" />
                <input
                  type="text"
                  id="username"
                  placeholder="Enter your fullname"
                  className=" bg-transparent ml-2 outline-none w-full  text-gray-600 text-sm "
                />
              </div>
            </div>
     
             

            <div className=" gap-2">
              <label htmlFor="email" className="text-black font-normal text-sm  block py-2 px-0 ">
                Email
              </label>
              <div className=" flex items-center bg-white rounded-md px-3 py-3 gap-0.5  w-full">
                <MdEmail className="cursor-pointer text-gray-500 text-lg" />
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  className=" bg-transparent ml-2 outline-none w-full  text-gray-600 text-sm "
                  />
              </div>
            </div>

  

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
                  type="text"
                  id="username"
                  placeholder="Enter your password"
                  className=" bg-transparent ml-2 outline-none w-full text-gray-600 text-sm "
                  />
              </div>

            </div>

             <div className=" gap-2 ">
              <label htmlFor="username" className="text-black font-normal text-sm  block py-2 px-0 ">
                Confirm Password
              </label>
              <div className=" flex items-center bg-white rounded-md px-3 py-3 gap-0.5  w-full">
                <BsFillShieldLockFill className="cursor-pointer text-gray-500 text-lg" />
                <input
                  type="text"
                  id="username"
                  placeholder="Enter your password"
                  className=" bg-transparent ml-2 outline-none w-full text-gray-600 text-sm "
                  />
              </div>

            </div>

            <button
              type="submit"
              className="mt-3 group flex items-center justify-center border-none outline-none cursor-pointer rounded-lg py-2 px-4 bg-cyan-500 text-white hover:text-lime-400 hover:bg-lime-100 transition-colors duration-200"
              >
              <span className=" text-[18px] transition duration-300 ease-in-out "> Register </span>
              <AiOutlineSwapRight className="text-[25px] transition-transform duration-300 group-hover:translate-x-1 ml-2" />
            </button>

            <span className="text-sm text-black text-center "> Don't have an account? {" "}

              <Link to="/forgot-password" className="text-decoration:underline cursor-pointer text-blue-500 ">
                Forgot Password?
              </Link>
            </span>

          </form>
        </div>
      </div>
    </div>
  );
};
export default Register
