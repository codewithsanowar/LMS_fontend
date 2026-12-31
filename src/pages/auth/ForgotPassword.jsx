
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

import {
  Mail,
  ArrowLeft,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import { server } from "../../config";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);
  const navigate = useNavigate();
  usePageTitle("ForgotPassword");
  
  
const handleSubmit = async (e) => {
  e.preventDefault();

  const cleanEmail = email.trim().toLowerCase();

  if (!cleanEmail) {
    toast.error("Please enter your email address");
    return;
  }

  setBtnLoading(true);

  try {
    const { data } = await axios.post(
      `${server}/api/user/forgot`,
      { email: cleanEmail },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 20000,
      }
    );

    toast.success(data.message || "Password reset link sent successfully!");
    navigate("/login");

  } catch (error) {
    console.error("Forgot Password Error:", error);
    console.error("Backend Response:", error.response?.data);

    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      (error.code === "ECONNABORTED"
        ? "Request timed out. Please try again."
        : error.code === "ERR_NETWORK"
        ? "Cannot connect to server. Check your backend."
        : error.message || "Something went wrong.");

    toast.error(message);

  } finally {
    setBtnLoading(false);
  }
};


  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#080808] flex items-center justify-center px-4 py-10 sm:px-6">

      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-100px] left-[-100px] h-80 w-80 rounded-full bg-orange-500/15 blur-[120px]" />
        <div className="absolute bottom-[-100px] right-[-100px] h-96 w-96 rounded-full bg-purple-600/15 blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-orange-500/5 blur-[120px]" />
      </div>

      {/* Grid Background */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      {/* Main Card */}
      <div className="w-full max-w-md">

        {/* Logo / Heading */}
        <div className="text-center mb-8 mt-15">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-orange-500 to-purple-600 shadow-lg shadow-orange-500/20 mb-5">
            <LockKeyhole className="w-8 h-8 text-white" />
          </div>

          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-semibold tracking-[3px] uppercase text-orange-400">
              Account Recovery
            </span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Forgot Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-500">
              Password?
            </span>
          </h1>

          <p className="text-gray-400 mt-3 text-sm sm:text-base leading-relaxed">
            Don't worry! It happens. Enter your registered email address and
            we'll send you a link to reset your password.
          </p>
        </div>

        {/* Form Card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] backdrop-blur-2xl shadow-2xl shadow-black/40 p-6 sm:p-8">

          <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-orange-500 via-purple-500 to-orange-500" />

          <div className="flex items-center gap-3 mb-7">
            <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-orange-500/10 border border-orange-500/20">
              <Mail className="h-5 w-5 text-orange-400" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-white">
                Reset Password
              </h2>
              <p className="text-xs text-gray-500">
                Enter your account email below
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-300 mb-2"
              >
                Email Address
              </label>

              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-orange-400 transition-colors" />

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  disabled={btnLoading}
                  className="w-full h-14 pl-12 pr-4 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-600 outline-none transition-all duration-300 focus:border-orange-500/70 focus:ring-4 focus:ring-orange-500/10 hover:border-white/20 disabled:opacity-60"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={btnLoading}
              className="group relative flex cursor-pointer items-center justify-center gap-3 w-full h-14 overflow-hidden rounded-xl bg-gradient-to-r from-orange-600 to-purple-600 text-white font-bold shadow-lg shadow-orange-600/20 transition-all duration-300 hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {btnLoading ? (
                <>
                  <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Sending Reset Link...
                </>
              ) : (
                <>
                  Send Reset Link
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Security Message */}
          <div className="flex items-start gap-3 mt-7 p-4 rounded-xl border border-green-500/10 bg-green-500/[0.05]">
            <ShieldCheck className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />

            <p className="text-xs text-gray-400 leading-relaxed">
              Your account security matters to us. Your password reset link
              will be sent securely to your registered email address.
            </p>
          </div>

          {/* Back to Login */}
          <div className="mt-7 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-orange-400 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Login
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-600 mt-7">
          © {new Date().getFullYear()} All Rights Reserved. Secure Account Recovery.
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
