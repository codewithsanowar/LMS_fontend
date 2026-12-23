
import React from "react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="relative isolate flex flex-col md:flex-row min-h-screen overflow-hidden bg-[#080808]">

      {/* Background Gradient */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 15% 10%, rgba(249,115,22,0.13), transparent 35%),
            radial-gradient(ellipse at 85% 30%, rgba(147,51,234,0.12), transparent 35%),
            radial-gradient(ellipse at 50% 100%, rgba(249,115,22,0.08), transparent 40%)
          `,
        }}
      />

      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "55px 55px",
        }}
      />

      {/* Orange Glow */}
      <div className="absolute top-20 left-0 -z-10 h-64 w-64 rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />

      {/* Purple Glow */}
      <div className="absolute top-40 right-0 -z-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />

      {/* Sidebar */}
      <div className="relative z-10 w-full md:w-64 mt-20 shrink-0">
        <Sidebar />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 w-full min-w-0 p-3 sm:p-5 md:p-4 mt-20">
        <div className="min-h-[calc(100vh-20px)] rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-xl p-4 sm:p-5 md:p-6 text-white">
          {children}
        </div>
      </div>

    </div>
  );
};

export default Layout;
