
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  House,
  BookOpen,
  Users,
  LogOut,
  X,
  Menu,
  GraduationCap,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);


  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: House,
      color: "text-orange-400",
      bg: "bg-orange-500/15",
    },
    {
      name: "Courses",
      path: "/admin/course",
      icon: BookOpen,
      color: "text-purple-400",
      bg: "bg-purple-500/15",
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: Users,
      color: "text-blue-400",
      bg: "bg-blue-500/15",
    },
    {
      name: "Subscriptions",
      path: "/admin/subscriptions",
      icon: GraduationCap,
      color: "text-green-400",
      bg: "bg-green-500/15",
    },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Navbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-4 bg-[#080808]/95 backdrop-blur-xl border-b border-white/10">

        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <GraduationCap size={23} className="text-white" />
          </div>

          <div>
            <h1 className="text-white font-bold text-lg leading-none">
              Admin Panel
            </h1>
            <p className="text-gray-500 text-[10px] mt-1 tracking-widest">
              CONTROL CENTER
            </p>
          </div>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="p-3 rounded-xl border border-white/10 bg-white/[0.05] text-white hover:bg-orange-500/20 hover:border-orange-500/30 transition-all"
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden transition-all duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50
          w-72 max-w-[85%] h-screen
          overflow-hidden
          bg-[#0b0b0d]
          border-r border-white/10
          shadow-2xl shadow-black/50
          transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-orange-500/10 blur-[100px]" />
          <div className="absolute top-[40%] -right-20 h-64 w-64 rounded-full bg-purple-600/10 blur-[100px]" />

          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
              `,
              backgroundSize: "35px 35px",
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col h-full p-5">

          {/* Close Button */}
          <div className="md:hidden flex justify-end mb-3">
            <button
              onClick={() => setOpen(false)}
              className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-gray-300 hover:text-white hover:bg-red-500/20 transition"
              aria-label="Close sidebar"
            >
              <X size={21} />
            </button>
          </div>

          {/* Logo */}
          <div className="flex items-center gap-3 px-2 py-5 mb-8">
            <div className="relative">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center shadow-xl shadow-orange-500/20">
                <GraduationCap size={27} className="text-white" />
              </div>

              <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-[3px] border-[#0b0b0d]" />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-white tracking-tight">
                Admin<span className="text-orange-500">Panel</span>
              </h1>

              <p className="text-[10px] text-gray-500 font-semibold tracking-[2px] mt-1">
                MANAGEMENT SYSTEM
              </p>
            </div>
          </div>

          {/* Admin Badge */}
          <div className="flex items-center gap-3 p-3 mb-8 rounded-2xl bg-gradient-to-r from-orange-500/10 to-purple-500/10 border border-white/10">
            <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
              <ShieldCheck className="text-orange-400" size={22} />
            </div>

            <div className="flex-1">
              <p className="text-white text-sm font-bold">Administrator</p>
              <p className="text-gray-500 text-xs mt-0.5">
                Full access control
              </p>
            </div>

            <Sparkles size={16} className="text-orange-400" />
          </div>

          {/* Navigation Heading */}
          <div className="flex items-center justify-between px-3 mb-4">
            <p className="text-[11px] font-bold text-gray-500 tracking-[2px]">
              MAIN MENU
            </p>

            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]" />
          </div>

          {/* Menu Items */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setOpen(false)}
                      className={`
                        relative flex items-center gap-3 px-3 py-3.5 rounded-xl
                        group overflow-hidden
                        transition-all duration-300
                        ${
                          active
                            ? "bg-gradient-to-r from-orange-500/20 to-purple-500/10 border border-orange-500/30 text-white shadow-lg shadow-orange-500/5"
                            : "text-gray-400 border border-transparent hover:text-white hover:bg-white/[0.06] hover:border-white/10"
                        }
                      `}
                    >
                      {/* Active Indicator */}
                      {active && (
                        <div className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-orange-500 shadow-[0_0_12px_#f97316]" />
                      )}

                      <div
                        className={`
                          h-10 w-10 rounded-xl flex items-center justify-center
                          transition-all duration-300
                          ${
                            active
                              ? item.bg
                              : "bg-white/[0.04] group-hover:bg-white/10"
                          }
                        `}
                      >
                        <Icon
                          size={20}
                          className={`transition-transform duration-300 group-hover:scale-110 ${
                            active
                              ? item.color
                              : "text-gray-400 group-hover:text-white"
                          }`}
                        />
                      </div>

                      <span className="flex-1 text-sm font-semibold">
                        {item.name}
                      </span>

                      <ChevronRight
                        size={17}
                        className={`transition-all duration-300 ${
                          active
                            ? "text-orange-400 translate-x-0"
                            : "text-gray-600 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom Section */}
          <div className="mt-auto">

            {/* Logout */}
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 p-3 rounded-xl border border-red-500/10 bg-red-500/[0.04] text-red-400 hover:bg-red-500/10 hover:border-red-500/30 transition-all duration-300 group"
            >
              <div className="h-10 w-10 rounded-xl bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition">
                <LogOut size={19} />
              </div>

              <span
               
                className="flex-1 text-sm font-semibold"
              >
                Logout
              </span>

              <ChevronRight
                size={17}
                className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
              />
            </Link>

            {/* Footer */}
            <div className="mt-6 pt-5 border-t border-white/10 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-400" />
                <span className="text-xs text-gray-400">
                  System Operational
                </span>
              </div>

              <p className="text-[10px] text-gray-600 tracking-wide">
                © 2026 CodeWithSanowar
              </p>

              <p className="text-[10px] text-gray-700 mt-1">
                All rights reserved.
              </p>
            </div>

          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
