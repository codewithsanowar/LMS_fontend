import React from "react";
import { useNavigate } from "react-router-dom";
import { server } from "../main";
import { UserData } from "../context/UserContext";
import { ArrowRight, Trash2 } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

const CourseCard = ({ course }) => {
  const { user } = UserData();
  const navigate = useNavigate();

  const deleteHandler = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?",
    );

    if (!confirmDelete) return;

    try {
      const { data } = await axios.delete(`${server}/api/course/${id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      toast.success(data.message || "Course deleted successfully");

      // Refresh page after successful deletion
      window.location.reload();
    } catch (error) {
      console.error("Delete Course Error:", error.response?.data || error);

      toast.error(error.response?.data?.message || "Failed to delete course");
    }
  };

  return (
    <div className="group relative overflow-hidden flex flex-col h-full rounded-2xl border border-white/20 bg-white/[0.04] p-3 sm:p-4 backdrop-blur-xl transition-all duration-400 hover:-translate-y-2 hover:border-blue-500/80 hover:bg-white/[0.07]">
      {/* Image */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={`${server}/${course.image}`}
          alt={course.title}
          className="w-full h-auto object-cover"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="pt-5 flex flex-col flex-1">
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
          <div className="flex flex-wrap items-center gap-1 mb-5">
            <span className="text-2xl text-white font-bold">Price</span>

            <span className="text-xl sm:text-2xl font-bold text-orange-400">
              Rs:{course.price}
            </span>

            <span className="text-md text-gray-500 line-through mt-1">
              Rs:{course.oldprice}
            </span>
          </div>

          {/* Buttons */}

          <>
            {user ? (
              user.role === "admin" ? (
                <button
                  onClick={() => navigate(`/course/study/${course._id}`)}
                  className="w-full bg-gray-200 hover:bg-gray-300 py-2.5 cursor-pointer rounded-md text-xs sm:text-sm font-medium transition"
                >
                  Study
                </button>
              ) : user.subscription?.some(
                  (id) => String(id?._id || id) === String(course._id),
                ) ? (
                <button
                  onClick={() => navigate(`/course/${course._id}`)}
                  className="w-full bg-gray-200 hover:bg-gray-300 py-2.5 cursor-pointer rounded-md text-lg sm:text-sm font-semibold transition"
                >
                  Continue Learning
                </button>
              ) : (
                <button
                  onClick={() => navigate(`/course/${course._id}`)}
                  className="w-full bg-gray-200 hover:bg-gray-300 py-2.5 cursor-pointer rounded-md text-lg sm:text-sm font-semibold transition"
                >
                  View Course
                </button>
              )
            ) : (
              <button
                onClick={() => navigate(`/course/${course._id}`)}
                className="w-full bg-gray-200 hover:bg-gray-300 py-2.5 cursor-pointer rounded-md text-lg sm:text-sm font-semibold transition"
              >
                View Course
              </button>
            )}
          </>

          {/* Admin Delete */}
          {user && user.role === "admin" && (
            <button
              type="button"
              onClick={() => deleteHandler(course._id)}
              className="mt-2 w-full bg-gray-200 hover:bg-gray-300 cursor-pointer text-red-600 py-2.5 rounded-md text-xs sm:text-sm font-medium transition"
            >
              <Trash2 className="inline-block w-4 h-4 mr-2" />
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
