// import axios from "axios";
// import { useState } from "react";

// const DovVari = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     licenseNo: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log("Checking Doctor License:", formData);

//     try{
//        const res = await axios.post('http://localhost:8080/auth/docvari' , formData);
//        console.log("Doctor vari" , res.data)
//        alert("Doctor Varified successfull");
//     }catch(error){
//       console.error("Error" , error);
//       alert("Failed to varify Doctor");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md">
//         {/* Icon */}
//         <div className="flex justify-center mb-4">
//           <span className="text-red-500 text-4xl">✔</span>
//         </div>

//         {/* Title */}
//         <h2 className="text-center text-2xl font-bold text-gray-800 mb-6">
//           Doctor License Verification
//         </h2>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-gray-700">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700">Licence No</label>
//             <input
//               type="text"
//               name="licenseNo"
//               value={formData.licenseNo}
//               onChange={handleChange}
//               required
//               className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
//           >
//             Check
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default DovVari;


import axios from "axios";
import { useState } from "react";

const DovVari = () => {
  const [formData, setFormData] = useState({
    email: "",
    licenseNo: "",
    message: "", // 🆕 message field
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Checking Doctor License + Sending Alert:", formData);

    try {
      const res = await axios.post("http://localhost:8080/auth/docvari", formData);
      console.log("Doctor verified & alert sent:", res.data);
      alert("Doctor Verified & Alert Sent Successfully ✅");
    } catch (error) {
      console.error("Error", error);
      alert("Failed to verify doctor or send alert ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <span className="text-red-500 text-4xl">✔</span>
        </div>

        {/* Title */}
        <h2 className="text-center text-2xl font-bold text-gray-800 mb-6">
          Doctor License Verification & Alert
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
            />
          </div>

          {/* License No */}
          <div>
            <label className="block text-gray-700">Licence No</label>
            <input
              type="text"
              name="licenseNo"
              value={formData.licenseNo}
              onChange={handleChange}
              required
              className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter alert message (e.g., Urgent blood needed at XYZ hospital)"
              required
              rows={4}
              className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
          >
            Send Alert
          </button>
        </form>
      </div>
    </div>
  );
};

export default DovVari;
