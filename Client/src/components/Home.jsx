import React from "react";
import DoctorImage from "../assets/DoctorImage.jpeg";
import DonatorImage from "../assets/DonatorImgae.jpeg";
import { NavLink } from "react-router-dom";

const Home = () => {
  const Button = ({ children, variant = "solid", className = "" }) => {
    const baseStyles =
      "px-6 py-2 rounded-full font-semibold transition duration-300";
    const variantStyles =
      variant === "outline"
        ? "border border-red-700 text-red-700 hover:bg-red-100"
        : "bg-red-700 text-white hover:bg-red-800";

    return (
      <button className={`${baseStyles} ${variantStyles} ${className}`}>
        {children}
      </button>
    );
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen py-10 px-4">
        <div className="max-w-6xl mx-auto">
          
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            
            <div className="w-full h-100 md:w-1/2 text-center md:text-left ">
              {/* <h1 className="text-4xl font-bold text-gray-800 mb-2 mt-5 mt-20"> */}
              <h1 className="text-4xl font-bold text-gray-800 mb-2 mt-20">
                Smart Blood Donation Alert System
              </h1>
              <p className="text-lg text-gray-600">
                A system to notify donors about urgent blood donation needs.
              </p>
              
              <NavLink to='/donar'>
                <button className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 cursor-pointer ">
                  Register
                </button>
                </NavLink>
              
                <NavLink to='/docvarifi' >
                <Button 
                  className="cursor-pointer bg-white ml-10 rounded-lg"
                  variant="outline"
                >
                  Give Alert As a Doctor
                </Button>
                </NavLink>
              
            </div>

            {/* Illustration */}
            <div className="w-full md:w-1/2 mt-6 md:mt-0">
              <img
                src={DonatorImage}
                alt="Doctor Illustration"
                className="w-full max-w-md mx-auto"
              />
            </div>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl text-red-500 mb-4">💧</div>
              <h2 className="text-xl font-semibold mb-2">Register as Donor</h2>
              <p className="text-gray-600 mb-4">
                Sign up to become a blood donor
              </p>
              
              <NavLink to='/donar'>
                <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 cursor-pointer">
                  Register
                </button>
                </NavLink>
             
            </div>

            
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl text-blue-500 mb-4">📄</div>
              <h2 className="text-xl font-semibold mb-2">
                Short info about system
              </h2>
              <p className="text-gray-600 mb-4">
                Learn how the system works and helps save lives
              </p>
              <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 cursor-pointer">
                Learn More
              </button>
            </div>

            
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="mb-4">
                <img
                  src={DoctorImage}
                  alt="Doctor Icon"
                  className="w-20 h-20 mx-auto rounded-full object-cover"
                />
              </div>
              <h2 className="text-xl font-semibold mb-2">Login for Doctor</h2>
              <p className="text-gray-600 mb-4">
                Access the system to request blood donations
              </p>
              
              <NavLink to='/doctor'>
                <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 cursor-pointer">
                  Login
                </button>
                </NavLink>
              
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
