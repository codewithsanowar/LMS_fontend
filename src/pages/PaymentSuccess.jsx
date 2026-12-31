
import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaCheckCircle,
  FaArrowRight,
  FaBookOpen,
  FaShieldAlt,
} from "react-icons/fa";
import usePageTitle from "../hooks/usePageTitle";

const PaymentSuccess = ({ user }) => {
  const { id } = useParams();
  usePageTitle("PaymentSuccess");

  // Prevent rendering before user data is available
  if (!user?._id) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-green-200 px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center max-w-md w-full">
          <p className="text-gray-700 font-medium">
            Please log in to view your payment confirmation.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center justify-center mt-5 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black to-green-200 px-4 py-10">
      <section
        className="bg-white shadow-2xl rounded-2xl p-7 sm:p-10 max-w-md w-full text-center animate-fadeIn"
        aria-labelledby="payment-success-title"
        aria-describedby="payment-success-description"
      >
        {/* Success Icon */}
        <div className="flex justify-center mb-5">
          <div className="bg-green-100 rounded-full p-4">
            <FaCheckCircle
              className="text-green-500 text-5xl sm:text-6xl"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Success Message */}
        <h1
          id="payment-success-title"
          className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3"
        >
          Payment Successful!
        </h1>

        <p
          id="payment-success-description"
          className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6"
        >
          Congratulations! Your payment was successful and your course
          subscription has been activated.
        </p>

        {/* Payment Reference */}
        {id && (
          <div className="bg-gray-100 rounded-xl p-4 mb-6 text-left">
            <div className="flex items-center gap-2 mb-2">
              <FaShieldAlt
                className="text-green-600"
                aria-hidden="true"
              />
              <p className="text-sm text-gray-500 font-medium">
                Payment Reference ID
              </p>
            </div>

            <p className="text-gray-800 font-semibold text-sm break-all">
              {id}
            </p>
          </div>
        )}

        {/* My Courses Button */}
        <Link
          to={`/${encodeURIComponent(user._id)}/mycourse`}
          className="group inline-flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3.5 px-5 rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-300"
        >
          <FaBookOpen aria-hidden="true" />
          My Courses
          <FaArrowRight
            className="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        {/* Footer */}
        <p className="text-xs text-gray-400 mt-6">
          Thank you for choosing CodeWithSanowar.
          <br />
          Happy Learning!
        </p>
      </section>
    </main>
  );
};

export default PaymentSuccess;
