import React from "react";
import { useNavigate } from "react-router-dom";
import { server } from "../config";


const MyEnrollCard = ({ course }) => {
  const navigate = useNavigate();

  return (
    <div className="group relative overflow-hidden flex flex-col h-full rounded-2xl border border-white/20 bg-white/[0.04] p-3 sm:p-4 backdrop-blur-xl transition-all duration-400 hover:-translate-y-2 hover:border-blue-500/80 hover:bg-white/[0.07]">
      {/* Image */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={`${server}/${course.image}`}
          alt={course.title}
          className="w-full h-auto object-cover "
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="pt-5 flex flex-col flex-1">
        {/* Author + Category */}

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-semibold leading-snug text-white mb-3 line-clamp-2 group-hover:text-orange-400 transition-colors duration-300">
          {course.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-6 mb-5 line-clamp-2">
          {course.description}
        </p>

        

        <div className="flex flex-wrap gap-5 mb-4">
          <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-200">
            👨‍🏫 {course.createdBy}
          </span>

          <span className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-200">
            🔎 {course.category}
          </span>

          <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-200">
            🌐 {course.language}
          </span>
        </div>

        {/* Course Details */}
        <div className="flex flex-wrap gap-5 mb-6 text-xs text-gray-200">
          <span className="rounded-full border border-white/20 px-3 py-1.5">
            ⏱ {course.duration} Weeks
          </span>

          <span className="rounded-full border border-white/20 px-3 py-1.5">
            📚 {course.lessons} Lessons
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto">
          <div className="flex flex-wrap items-center gap-1 mb-5"></div>

          {/* Buttons */}
          <>
            <button
              onClick={() => navigate(`/course/lecture/${course._id}`)}
              className="w-full bg-gray-200 hover:bg-gray-300 py-2.5 cursor-pointer rounded-md text-lg sm:text-sm font-semibold transition"
            >
              Watch Now
            </button>
          </>
          {/* Admin Delete */}
        </div>
      </div>
    </div>
  );
};

export default MyEnrollCard;
