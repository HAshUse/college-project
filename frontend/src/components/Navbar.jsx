import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div
          onClick={() => navigate(token ? "/home" : "/login")}
          className="cursor-pointer font-bold text-xl text-blue-600 tracking-tight flex items-center gap-2"
        >
          <span className="text-2xl">🧠</span> Alzheimer AI
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {token ? (
            <>
              <button
                onClick={() => navigate("/home")}
                className={`font-medium transition ${isActive("/home") ? "text-blue-600" : "text-gray-600 hover:text-blue-500"}`}
              >
                Home
              </button>
              <button
                onClick={() => navigate("/upload")}
                className={`font-medium transition ${isActive("/upload") ? "text-blue-600" : "text-gray-600 hover:text-blue-500"}`}
              >
                Upload
              </button>
              <button
                onClick={() => navigate("/about")}
                className={`font-medium transition ${isActive("/about") ? "text-blue-600" : "text-gray-600 hover:text-blue-500"}`}
              >
                About
              </button>
              <button
                onClick={logout}
                className="text-red-600 font-semibold hover:bg-red-50 px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className={`font-medium transition px-4 py-2 rounded-lg ${isActive("/login") ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-blue-500"}`}
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="bg-blue-600 text-white font-medium px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-600 hover:text-blue-600 focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="h-7 w-7" />
            ) : (
              <Bars3Icon className="h-7 w-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0 origin-top animate-fade-in-down">
          <div className="px-4 py-6 space-y-4 flex flex-col">
            {token ? (
              <>
                <button
                  onClick={() => { navigate("/home"); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium ${isActive("/home") ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"}`}
                >
                  Home
                </button>
                <button
                  onClick={() => { navigate("/upload"); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium ${isActive("/upload") ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"}`}
                >
                  Upload Scan
                </button>
                <button
                  onClick={() => { navigate("/about"); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium ${isActive("/about") ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"}`}
                >
                  About Project
                </button>
                <button
                  onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                  className="w-full text-left px-4 py-3 rounded-xl font-semibold text-red-600 bg-red-50 mt-4"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => { navigate("/login"); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-medium ${isActive("/login") ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"}`}
                >
                  Login
                </button>
                <button
                  onClick={() => { navigate("/register"); setIsMobileMenuOpen(false); }}
                  className="w-full text-center mt-2 bg-blue-600 text-white font-medium px-4 py-3 rounded-xl shadow-md"
                >
                  Create Account
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}