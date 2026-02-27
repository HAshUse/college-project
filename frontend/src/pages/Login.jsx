// import React, { useState } from "react";
// import Navbar from "../components/Navbar";
// import { EnvelopeIcon, LockClosedIcon } from "@heroicons/react/24/outline";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     const user = JSON.parse(localStorage.getItem("user"));

//     if (!user) {
//       alert("No account found. Please register.");
//       return;
//     }

//     if (email === user.email && password === user.password) {
//       localStorage.setItem("isLoggedIn", "true");
//       navigate("/home");
//     } else {
//       alert("Invalid email or password");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />

//       <div className="flex justify-center items-center py-20 px-4">
//         <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
//           <h2 className="text-2xl font-bold text-center text-gray-800">
//             Login to Alzheimer AI
//           </h2>

//           <form onSubmit={handleLogin} className="mt-8 space-y-6">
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

//             <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold">
//               Login
//             </button>
//             <p className="text-center text-sm text-gray-600 mt-6">
//             Don’t have an account?{" "}
//             <span
//               onClick={() => navigate("/register")}
//               className="text-blue-600 font-medium cursor-pointer hover:underline"
//             >
//               Register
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
import { loginUser } from "../server/api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await loginUser(form);

    if (res.token) {
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      navigate("/home");
    } else {
      alert(res.message || "Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="flex justify-center items-center py-10 sm:py-20 px-4">
        <div className="bg-white w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-800">
            Login to Alzheimer AI
          </h2>

          <form onSubmit={handleLogin} className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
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
              Login
            </button>
            <p className="text-center text-sm text-gray-600 mt-6">
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-blue-600 font-medium cursor-pointer hover:underline"
              >
                Register
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}