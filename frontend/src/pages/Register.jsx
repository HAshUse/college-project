// import React, { useState } from "react";
// import Navbar from "../components/Navbar";
// import { UserIcon, EnvelopeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
// import { useNavigate } from "react-router-dom";


// export default function Register() {
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleRegister = (e) => {
//     e.preventDefault();

//     if (!name || !email || !password) {
//       alert("All fields are required");
//       return;
//     }

//     localStorage.setItem(
//       "user",
//       JSON.stringify({ name, email, password })
//     );

//     alert("Registration successful. Please login.");
//     navigate("/");
//   };

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />

//       <div className="flex justify-center items-center py-20 px-4">
//         <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
//           <h2 className="text-2xl font-bold text-center text-gray-800">
//             Create Account
//           </h2>

//           <form onSubmit={handleRegister} className="mt-8 space-y-6">
//             <div className="relative">
//               <UserIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg"
//               />
//             </div>

//             <div className="relative">
//               <EnvelopeIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg"
//               />
//             </div>

//             <div className="relative">
//               <LockClosedIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border rounded-lg"
//               />
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold"
//             >
//               Register
//             </button>
//             <p className="text-center text-sm text-gray-600 mt-6">
//             Already have an account?{" "}
//             <span
//               onClick={() => navigate("/login")}
//               className="text-blue-600 font-medium cursor-pointer hover:underline"
//             >
//               Login
//             </span>
//           </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../server/api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleRegister = async (e) => {
    e.preventDefault();

    const res = await registerUser(form);

    if (res.message === "User registered successfully") {
      alert("Registration successful. Please login.");
      navigate("/login");
    } else {
      alert(res.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="flex justify-center items-center py-10 sm:py-20 px-4">
        <div className="bg-white w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-800">
            Create Account
          </h2>

          <form onSubmit={handleRegister} className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
            <input
              placeholder="Full Name"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-2.5 sm:p-3 border rounded-lg text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              placeholder="Email Address"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full p-2.5 sm:p-3 border rounded-lg text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full p-2.5 sm:p-3 border rounded-lg text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 sm:py-3 rounded-lg font-semibold transition mt-2">
              Register
            </button>
            <p className="text-center text-sm text-gray-600 mt-6">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-blue-600 font-medium cursor-pointer hover:underline"
              >
                Login
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}