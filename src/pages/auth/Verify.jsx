import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowLeft, Mail, Loader2 } from "lucide-react";
import { UserData } from "../../context/UserContext";
import usePageTitle from "../../hooks/usePageTitle";

const Verify = () => {
  const { btnLoading, verifyOtp } = UserData();
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  usePageTitle("Verify");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await verifyOtp(Number(otp), navigate);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 mt-20">
          <h1 className="text-3xl font-extrabold text-white">
            CodeWithSanowar
          </h1>

          <p className="text-gray-400 mt-2">
            Secure your account with verification.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-7 sm:p-9">
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center">
              <ShieldCheck size={35} className="text-indigo-600" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 text-center">
            OTP Verification
          </h2>

          <p className="text-gray-500 text-sm text-center mt-3 leading-6">
            We've sent a 6-digit verification code to your registered email
            address.
          </p>

          <div className="flex items-center justify-center gap-2 mt-5 text-indigo-600 font-semibold text-sm">
            <Mail size={17} />
            <span>your-email@example.com</span>
          </div>

          <form onSubmit={handleSubmit} className="mt-8">
            <label className="block text-sm font-semibold text-gray-700 text-center mb-4">
              Enter 6-Digit Verification Code
            </label>

            <input
              type="number"
              value={otp}
              maxLength={6}
              inputMode="numeric"
              placeholder="000000"
              onChange={(e) => setOtp(e.target.value)}
              className="w-full h-14 px-4 border-2 border-gray-200 rounded-xl text-center text-2xl tracking-[1rem] font-extrabold text-indigo-600 placeholder:text-gray-300 placeholder:tracking-[1rem] outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all"
            />

            <button
              type="submit"
              disabled={btnLoading}
              className="w-full mt-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-lg shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
            >
              {btnLoading ? (
                <>
                  <Loader2 size={23} className="animate-spin" />
                  Please wait...
                </>
              ) : (
                "Verify Account"
              )}
            </button>
          </form>

          <div className="border-t border-gray-100 mt-7 pt-6">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-gray-500 hover:text-indigo-600 font-semibold text-sm transition"
            >
              <ArrowLeft size={17} />
              Back to Login
            </Link>
          </div>
        </div>

        <p className="text-center text-gray-500 text-xs mt-7">
          © 2026 CodeWithSanowar. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Verify;
