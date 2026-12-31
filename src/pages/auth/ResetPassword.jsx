
import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

import {
  LockKeyhole,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import { server } from "../../config";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  
  usePageTitle("ResetPassword");
  const navigate = useNavigate();
  const params = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setBtnLoading(true);

    try {
      const { data } = await axios.post(
        `${server}/api/user/reset?token=${encodeURIComponent(params.token)}`,
        { password }
      );

      toast.success(data.message || "Password reset successfully!");
      navigate("/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to reset password. Please try again."
      );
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

      {/* Main Content */}
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-orange-500 to-purple-600 shadow-lg shadow-orange-500/20 mb-5">
            <LockKeyhole className="w-8 h-8 text-white" />
          </div>

          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-semibold tracking-[3px] uppercase text-orange-400">
              Secure Your Account
            </span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Reset Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-500">
              Password
            </span>
          </h1>

          <p className="text-gray-400 mt-3 text-sm sm:text-base leading-relaxed">
            Create a new strong password to protect your account and continue
            your learning journey.
          </p>
        </div>

        {/* Reset Password Card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] backdrop-blur-2xl shadow-2xl shadow-black/40 p-6 sm:p-8">

          {/* Top Gradient */}
          <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-orange-500 via-purple-500 to-orange-500" />

          {/* Card Heading */}
          <div className="flex items-center gap-3 mb-7">
            <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-purple-500/10 border border-purple-500/20">
              <LockKeyhole className="h-5 w-5 text-purple-400" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-white">
                Create New Password
              </h2>
              <p className="text-xs text-gray-500">
                Enter and confirm your new password
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* New Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-300 mb-2"
              >
                New Password
              </label>

              <div className="relative group">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-orange-400 transition-colors" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  disabled={btnLoading}
                  className="w-full h-14 pl-12 pr-12 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-600 outline-none transition-all duration-300 focus:border-orange-500/70 focus:ring-4 focus:ring-orange-500/10 hover:border-white/20 disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-400 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Password must contain at least 8 characters.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-semibold text-gray-300 mb-2"
              >
                Confirm Password
              </label>

              <div className="relative group">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-purple-400 transition-colors" />

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  disabled={btnLoading}
                  className="w-full h-14 pl-12 pr-12 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-600 outline-none transition-all duration-300 focus:border-purple-500/70 focus:ring-4 focus:ring-purple-500/10 hover:border-white/20 disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-purple-400 transition-colors"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              {confirmPassword && password === confirmPassword && (
                <p className="flex items-center gap-2 text-xs text-green-400 mt-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Passwords match
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={btnLoading}
              className="group relative cursor-pointer flex items-center justify-center gap-3 w-full h-14 overflow-hidden rounded-xl bg-gradient-to-r from-orange-600 to-purple-600 text-white font-bold shadow-lg shadow-orange-600/20 transition-all duration-300 hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {btnLoading ? (
                <>
                  <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Resetting Password...
                </>
              ) : (
                <>
                  Reset Password
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Security Message */}
          <div className="flex items-start gap-3 mt-7 p-4 rounded-xl border border-green-500/10 bg-green-500/[0.05]">
            <ShieldCheck className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />

            <p className="text-xs text-gray-400 leading-relaxed">
              Choose a strong password that you haven't used before. Keep your
              account safe and secure.
            </p>
          </div>

          {/* Back to Login */}
          <div className="mt-7 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-orange-400 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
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

export default ResetPassword;
