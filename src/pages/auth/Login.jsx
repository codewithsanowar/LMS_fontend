
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, Code2, Loader2 } from "lucide-react";

import { UserData } from "../../context/UserContext";
import { CourseData } from "../../context/CourseContext";
import usePageTitle from "../../hooks/usePageTitle";

const Login = () => {
  const navigate = useNavigate();
  usePageTitle("Login");
  const { btnLoading, loginUser } = UserData();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { fetchMyCourse } = CourseData();

  const [errors, setErrors] = useState({});

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate Form
  const validateForm = () => {
    const newErrors = {};

    const email = formData.email.trim();

    if (!email) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    } else if (email.length > 254) {
      newErrors.email = "Email address is too long";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length > 72) {
      newErrors.password = "Invalid password length";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle Login Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (btnLoading) return;

    if (!validateForm()) return;

    try {
      await loginUser(
        formData.email.trim().toLowerCase(),
        formData.password,
        navigate,
        fetchMyCourse
      );
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center overflow-x-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-3 py-8 sm:px-5 sm:py-10 md:px-8">

      <div className="w-full max-w-md min-w-0">

        {/* Logo / Heading */}
        {/* <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Code2 size={32} className="text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-extrabold text-white">Welcome Back!</h1>

          <p className="text-gray-400 mt-2">
            Login to continue your learning journey.
          </p>
        </div> */}

        {/* Login Card */}
        <div className="w-full min-w-0 bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-7 md:p-9 mt-8 sm:mt-12 md:mt-20">

          <h2 className="flex justify-center text-xl sm:text-2xl font-bold text-gray-900 mb-2 text-center">
            Login Account
          </h2>

          <p className="text-gray-500 flex justify-center text-xs sm:text-sm mb-6 sm:mb-7 text-center">
            Enter your details to access your account.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Email */}
            <div className="w-full min-w-0">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email Address
              </label>

              <div className="relative w-full">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  maxLength={254}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`w-full min-w-0 pl-12 pr-4 py-3.5 border rounded-xl outline-none transition-all text-gray-800 text-sm sm:text-base ${
                    errors.email
                      ? "border-red-500 focus:ring-4 focus:ring-red-500/10"
                      : "border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  }`}
                />
              </div>

              {errors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="text-red-500 text-xs mt-1.5"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="w-full min-w-0">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Password
              </label>

              <div className="relative w-full">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                  maxLength={72}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className={`w-full min-w-0 pl-12 pr-12 py-3.5 border rounded-xl outline-none transition-all text-gray-800 text-sm sm:text-base ${
                    errors.password
                      ? "border-red-500 focus:ring-4 focus:ring-red-500/10"
                      : "border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  }`}
                />

                {/* Show / Hide Password */}
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {errors.password && (
                <p
                  id="password-error"
                  role="alert"
                  className="text-red-500 text-xs mt-1.5"
                >
                  {errors.password}
                </p>
              )}
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end w-full">
              <Link
                to="/forgot"
                className="text-blue-700 font-medium text-sm hover:text-indigo-700 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              disabled={btnLoading}
              type="submit"
              className="w-full mt-2 cursor-pointer py-3 sm:py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-base sm:text-lg shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
            >
              {btnLoading ? (
                <>
                  <Loader2 size={23} className="animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login Now"
              )}
            </button>
          </form>

          {/* Signup */}
          <p className="text-center text-gray-500 text-xs sm:text-sm mt-6 sm:mt-7">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-indigo-600 font-bold hover:text-indigo-800 transition-colors"
            >
              Create Account
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs mt-6 sm:mt-7 px-2">
          © 2026 CodeWithSanowar. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;
