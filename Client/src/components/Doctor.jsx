import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Doctor = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    gender: "",
    email: "",
    phone: "",
    licenseNo: "",
    hospitalAddress: "",
  });

  // ✅ Generic change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(data.phone)) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }

    try {
      console.log("Submitting:", data);
      const res = await axios.post("http://localhost:8080/auth/doctor", data);
      console.log("Doctor Saved", res.data);
      alert("Doctor is registered!");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Failed to add Doctor");
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
          <div className="flex flex-col items-center mb-6">
            <div className="text-[#D9534F] text-4xl mb-2">🩺</div>
            <h1 className="text-2xl font-bold text-gray-800">
              Doctor Registration
            </h1>
          </div>

          <form className="space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="block mb-1 text-gray-700">Name</label>
              <input
                name="name"
                value={data.name}
                onChange={handleChange}
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
              />
            </div>

            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Gender</label>
                <select
                  name="gender"
                  value={data.gender}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">Email</label>
                <input
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  type="email"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-gray-700">Phone number</label>
              <input
                name="phone"
                value={data.phone}
                onChange={handleChange}
                type="tel"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-700">Licence no</label>
              <input
                name="licenseNo"
                value={data.licenseNo}
                onChange={handleChange}
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-700">
                Hospital address
              </label>
              <input
                name="hospitalAddress"
                value={data.hospitalAddress}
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

export default Doctor;
