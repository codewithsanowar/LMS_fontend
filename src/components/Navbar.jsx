import React, { useState } from "react";
import {
  Menu,
  X,
  User,
  Settings,
  LogOut,
  Phone,
  ChevronDown,
  Code2,
} from "lucide-react";
import profilelogo from "../assets/profilelogo.png";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../context/UserContext";
import toast from "react-hot-toast";

const Navbar = ({ isAuth }) => {
  const { user, setIsAuth, setUser } = UserData();
  const [profileOpen, setProfileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "About", path: "/about" }, 
  ];

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = () => {
    localStorage.clear();
    setUser([]);
    setIsAuth(false);
    setProfileOpen(false);
    closeSidebar();
    toast.success("Logged Out");
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="absolute top-0 left-0 z-50 w-full bg-transparent text-white border-none">
        <div className="max-w-[2000px] mx-auto h-[85px] px-5 md:px-8 flex items-center justify-between">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-1">
            <Code2 size={43} className="text-white" />
            <div className="flex flex-col leading-[19px]">
              <span className="text-2xl font-bold text-gray-100">
                CodeWithSanowar
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-9 bg-[#141414] border border-white/20 rounded-xl px-8 py-4 mr-18">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-300 hover:text-orange-400 transition font-bold whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-7">
            {isAuth ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 hover:bg-white/10 transition"
                >
                  {user.profilePic || user.avatar ? (
                    <img
                      src={user.profilePic || user.avatar}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <img
                      src={profilelogo}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  )}

                  <span className="font-semibold">
                    {user.name || "Profile"}
                  </span>

                  <ChevronDown
                    size={17}
                    className={`transition-transform ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* PROFILE DROPDOWN */}
                {profileOpen && (
                  <div className="absolute right-0 top-14 w-[355px] bg-white text-gray-900 rounded-xl shadow-2xl overflow-hidden">
                    <div className="flex items-center gap-3 p-5">
                      {user.profilePic || user.avatar ? (
                        <img
                          src={user.profilePic || user.avatar}
                          alt="Profile"
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                          <img
                            src={profilelogo}
                            alt="Profile"
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="font-bold text-md">
                          {user.name || "User"}
                        </h3>
                        <p className="text-md text-gray-500 break-all">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2 px-4 pb-4">
                      {user && user.role !== "admin" ? (
                        <button
                          onClick={() => navigate(`/${user._id}/mycourse`)}
                          className="flex-1 flex items-center cursor-pointer justify-center gap-2 border rounded-lg py-2.5 text-md hover:bg-gray-100"
                        >
                          <Settings size={17} />
                          My Courses
                        </button>
                      ) : (
                        <button
                          to="/profile"
                          onClick={() => navigate(`/admin/dashboard`)}
                          className="flex-1 flex items-center cursor-pointer justify-center gap-2 border rounded-lg py-2.5 text-md hover:bg-gray-100"
                        >
                          <Settings size={17} />
                          Admin Dashbord
                        </button>
                      )}

                      <button
                        onClick={handleLogout}
                        className="flex-1 flex cursor-pointer text-red-600 items-center justify-center gap-2 border rounded-lg py-2.5 text-md hover:bg-gray-100"
                      >
                        <LogOut size={17} />
                        Sign Out
                      </button>
                    </div>
                    <div className="bg-gray-100 text-center py-3 text-xs text-gray-500">
                      Secured by{" "}
                      <strong className="text-gray-800">CodeWithSanowar</strong>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="border-2 w-25 h-10 rounded-2xl flex items-center justify-center font-bold text-gray-200 border-gray-500  hover:bg-blue-500  transition"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-white font-bold"
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* MOBILE OVERLAY */}
      <div
        onClick={closeSidebar}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 lg:hidden ${
          sidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed top-0 right-0 z-[70] h-dvh w-[340px] max-w-[88%] bg-white text-black shadow-2xl flex flex-col transition-transform duration-300 lg:hidden ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* SIDEBAR HEADER */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
          <Link
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-2 font-bold text-2xl"
          >
            CodeWithSanowar
          </Link>

          <button
            onClick={closeSidebar}
            className="p-1 hover:bg-gray-100 rounded"
            aria-label="Close menu"
          >
            <X size={23} />
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <nav className="flex flex-col px-5 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeSidebar}
              className="py-4 text-[15px] font-medium border-b border-gray-100 hover:text-orange-500 transition"
            >
              {link.name}
            </Link>
          ))}

          
        </nav>

        {/* MOBILE USER SECTION */}
        <div className="mt-auto px-5 pt-5 pb-4 border-t border-gray-300">
          {isAuth && user ? (
            <>
              <div className="flex items-center gap-3 mb-5">
                {user.profilePic || user.avatar ? (
                  <img
                    src={user.profilePic || user.avatar}
                    alt="Profile"
                    className="w-11 h-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center">
                    <img
                      src={profilelogo}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="font-bold text-sm">{user.name || "User"}</h3>
                  <p className="text-xs text-gray-500 break-all">
                    {user.email}
                  </p>
                </div>
              </div>

              {user && user.role !== "admin" ? (
                <button
                  onClick={() => navigate(`/${user._id}/mycourse`)}
                   className="flex items-center justify-center gap-2 w-full border border-gray-400 rounded-lg py-3 text-sm font-medium hover:bg-gray-50"
                >
                  <Settings size={17} />
                  My Courses
                </button>
              ) : (
                <button
                  to="/profile"
                 onClick={() => navigate(`/admin/dashboard`)}
                   className="flex items-center justify-center gap-2 w-full border border-gray-400 rounded-lg py-3 text-sm font-medium hover:bg-gray-50"
                >
                  <Settings size={17} />
                  Admin Dashbord
                </button>
              )}

              <button
                onClick={handleLogout}
                className="flex items-center text-red-500 justify-center gap-2 w-full mt-3 border border-gray-400 rounded-lg py-3 text-sm font-medium hover:bg-gray-50"
              >
                <LogOut size={17} />
                Sign Out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={closeSidebar}
              className="block text-center bg-black text-white py-3 rounded-lg font-semibold"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* FOOTER */}
        <div className="bg-gray-100 text-center py-4 text-xs text-gray-500">
          Secured by <strong className="text-gray-800">CodeWithSanowar</strong>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
