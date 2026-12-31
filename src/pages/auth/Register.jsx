
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  UserPlus,
} from "lucide-react";

import { UserData } from "../../context/UserContext";
import usePageTitle from "../../hooks/usePageTitle";

const Register = () => {
  const navigate = useNavigate();
  usePageTitle("Register");
  const { btnLoading, registerUser } = UserData();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear individual field error
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate Form
  const validateForm = () => {
    const newErrors = {};

    const name = formData.name.trim();
    const email = formData.email.trim();

    if (!name) {
      newErrors.name = "Full name is required";
    } else if (name.length < 2) {
      newErrors.name = "Name must contain at least 2 characters";
    } else if (name.length > 80) {
      newErrors.name = "Name cannot exceed 80 characters";
    }

    if (!email) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters";
    } else if (formData.password.length > 72) {
      newErrors.password = "Password cannot exceed 72 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle Register Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (btnLoading) return;

    if (!validateForm()) return;

    try {
      await registerUser(
        formData.name.trim(),
        formData.email.trim().toLowerCase(),
        formData.password,
        navigate
      );
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">

      <div className="w-full max-w-md mt-20">

        {/* Register Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-7 sm:p-9">

          {/* Heading */}
          <div className="flex items-center justify-center gap-2 mb-2">

            <UserPlus size={26} className="text-indigo-600" />

            <h2 className="text-2xl font-bold text-gray-900">
              Create Account
            </h2>

          </div>

          <p className="text-gray-500 text-center text-sm mb-7">
            Fill in your details to get started.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Full Name */}
            <div>

              <label
                htmlFor="name"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Full Name
              </label>

              <div className="relative">

                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  maxLength={80}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`w-full pl-12 pr-4 py-3.5 border rounded-xl outline-none transition-all ${
                    errors.name
                      ? "border-red-500 focus:ring-4 focus:ring-red-500/10"
                      : "border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  }`}
                />

              </div>

              {errors.name && (
                <p
                  id="name-error"
                  role="alert"
                  className="text-red-500 text-xs mt-1.5"
                >
                  {errors.name}
                </p>
              )}

            </div>

            {/* Email */}
            <div>

              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  maxLength={254}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`w-full pl-12 pr-4 py-3.5 border rounded-xl outline-none transition-all ${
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
            <div>

              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Create Password
              </label>

              <div className="relative">

                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  maxLength={72}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : "password-hint"
                  }
                  className={`w-full pl-12 pr-12 py-3.5 border rounded-xl outline-none transition-all ${
                    errors.password
                      ? "border-red-500 focus:ring-4 focus:ring-red-500/10"
                      : "border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

              {errors.password ? (
                <p
                  id="password-error"
                  role="alert"
                  className="text-red-500 text-xs mt-1.5"
                >
                  {errors.password}
                </p>
              ) : (
                <p id="password-hint" className="text-gray-400 text-xs mt-1.5">
                  Password must contain at least 8 characters.
                </p>
              )}

            </div>

            {/* Register Button */}
            <button
              disabled={btnLoading}
              type="submit"
              className="w-full cursor-pointer py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-lg shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
            >
              {btnLoading ? (
                <>
                  <Loader2 size={23} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>

          </form>

          {/* Login Link */}
          <p className="text-center text-gray-500 text-sm mt-7">
            Already have an account?{" "}

            <Link
              to="/login"
              className="text-indigo-600 font-bold hover:text-indigo-800 transition-colors"
            >
              Login Now
            </Link>

          </p>

        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs mt-7">
          © 2026 CodeWithSanowar. All rights reserved.
        </p>

      </div>

    </div>
  );
};

export default Register;
