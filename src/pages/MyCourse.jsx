
import React, { useState } from "react";
import { CourseData } from "../context/CourseContext";
import MyEnrollCard from "../components/MyEnrollCard";
import { BookOpen, RefreshCw } from "lucide-react";

const MyCourse = () => {
  const { mycourse, fetchMyCourse } = CourseData();

  const [refreshing, setRefreshing] = useState(false);

  const enrolledCourses = Array.isArray(mycourse) ? mycourse : [];

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await fetchMyCourse();
    } catch (error) {
      console.error("Failed to refresh courses:", error);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#080808] px-4 sm:px-6 md:px-10 py-10">

      {/* BACKGROUND GRADIENT */}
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

      {/* BACKGROUND GRID */}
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

      {/* ORANGE GLOW */}
      <div className="absolute top-20 left-0 -z-10 h-64 w-64 rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />

      {/* PURPLE GLOW */}
      <div className="absolute top-40 right-0 -z-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-[1950px] mx-auto mt-20">

        {enrolledCourses.length > 0 ? (
          <>
            {/* HEADING */}
            <div className="mb-10 text-center">

              <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full border border-orange-500/20 bg-orange-500/10">
                <BookOpen className="w-4 h-4 text-orange-400" />

                <span className="text-orange-400 text-xs font-bold uppercase tracking-[2px]">
                  My Learning Space
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                My Learning Dashboard
              </h1>

              <p className="text-gray-400 mt-3 text-sm sm:text-base">
                Track your enrolled courses and continue learning
              </p>

              {/* COURSE COUNT */}
              <div className="flex flex-wrap items-center justify-center gap-3 mt-5">

                <span className="px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] text-sm text-gray-300">
                  <span className="text-orange-400 font-bold">
                    {enrolledCourses.length}
                  </span>{" "}
                  Enrolled{" "}
                  {enrolledCourses.length === 1 ? "Course" : "Courses"}
                </span>

                <button
                  type="button"
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] text-sm text-gray-300 hover:border-orange-500/40 hover:text-orange-400 transition-all disabled:opacity-50"
                >
                  <RefreshCw
                    className={`w-4 h-4 ${
                      refreshing ? "animate-spin" : ""
                    }`}
                  />

                  {refreshing ? "Refreshing..." : "Refresh"}
                </button>

              </div>
            </div>

            {/* ENROLLED COURSES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {enrolledCourses.map((course) => (
                <MyEnrollCard key={course._id} course={course} />
              ))}
            </div>
          </>
        ) : (
          /* EMPTY STATE */
          <div className="relative z-10 flex flex-col items-center justify-center text-center mt-20">

            <div className="w-24 h-24 rounded-3xl border border-orange-500/20 bg-orange-500/10 flex items-center justify-center mb-6">
              <BookOpen className="w-12 h-12 text-orange-400" />
            </div>

            <h2 className="text-white text-xl sm:text-2xl font-bold">
              No Courses Enrolled Yet
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-3 max-w-md">
              Your learning journey starts here. Explore our courses and
              start building your skills today.
            </p>

            <button
              type="button"
              onClick={() => (window.location.href = "/courses")}
              className="mt-6 px-7 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all shadow-lg shadow-orange-500/20"
            >
              Browse Courses
            </button>

          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourse;
