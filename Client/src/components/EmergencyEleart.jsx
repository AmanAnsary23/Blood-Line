import { useState } from "react";

const EmergencyEleart = () => {
  const [formData, setFormData] = useState({
    doctorName: "",
    patientName: "",
    bloodGroup: "",
    age: "",
    gender: "",
    hospitalName: "",
    hospitalAddress: "",
    minTimeToDonate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Emergency Alert Submitted:", formData);
    // send to backend here
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-xl bg-white shadow-lg rounded-2xl p-6">
          <div className="flex flex-col items-center mb-6">
            <div className="text-red-600 text-4xl mb-2">❗</div>
            <h1 className="text-2xl font-bold text-gray-800 text-center">
              Emerge<div>EmergencyEleart</div>ncy Blood Donation Alert
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-gray-700">Doctor Name</label>
              <input
                name="doctorName"
                value={formData.doctorName}
                onChange={handleChange}
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-700">Patient Name</label>
              <input
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                required
              />
            </div>

            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">
                  Blood Group Needed
                </label>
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

              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">
                  Age of Patient
                </label>
                <input
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  type="number"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                  required
                />
              </div>
            </div>

            <div className="flex space-x-4">
              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">
                  Gender of Patient
                </label>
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

              <div className="w-1/2">
                <label className="block mb-1 text-gray-700">
                  Hospital Name
                </label>
                <input
                  name="hospitalName"
                  value={formData.hospitalName}
                  onChange={handleChange}
                  type="text"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-gray-700">
                Hospital Address
              </label>
              <input
                name="hospitalAddress"
                value={formData.hospitalAddress}
                onChange={handleChange}
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-700">
                Minimum Time to Donation Needed
              </label>
              <input
                name="minTimeToDonate"
                value={formData.minTimeToDonate}
                onChange={handleChange}
                type="text"
                placeholder="e.g. Within 2 hours"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition duration-200"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default EmergencyEleart;
