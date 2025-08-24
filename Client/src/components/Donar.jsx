import { useState } from "react";
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Donar = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    email: "",
    bloodGroup: "",
    healthProblems: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const res = await axios.post("http://localhost:8080/auth/donor" , formData);
      console.log("Donor saved:" , res.data);
      alert("Donor added successfully!");
      navigate('/');
    } catch (error) {
      console.error("Error" , error);
      alert("Failed to add donor");
    }
  };


  
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
          <div className="flex flex-col items-center mb-6">
            <div className="text-red-500 text-4xl mb-2">🩸</div>
            <h1 className="text-2xl font-bold text-gray-800">
              Blood Donor Registration
            </h1>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-gray-700">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                required
              />
            </div>

            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Age</label>
                <input
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  type="number"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                  required
                />
              </div>

              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                  required
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block mb-1 text-gray-700">Email</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-700">Blood Group</label>
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                required
              >
                <option value="">Select</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 text-gray-700">
                Any health problems
              </label>
              <input
                name="healthProblems"
                value={formData.healthProblems}
                onChange={handleChange}
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition duration-200"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Donar;
