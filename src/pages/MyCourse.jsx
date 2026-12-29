
import React from 'react'
import { CourseData } from '../context/CourseContext'
import MyEnrollCard from '../components/MyEnrollCard';
import { useNavigate } from 'react-router-dom';

const MyCourse = () => {
    const { mycourse } = CourseData();
    const navigate = useNavigate();

    console.log(mycourse)
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#080808] px-4 md:px-10 py-10">

      {/* Background Gradient */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 15% 10%, rgba(249,115,22,0.13), transparent 35%),
            radial-gradient(ellipse at 85% 30%, rgba(147,51,234,0.12), transparent 35%),
            radial-gradient(ellipse at 50% 100%, rgba(249,115,22,0.08), transparent 40%)
          `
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
          backgroundSize: "55px 55px"
        }}
      />

      {/* Orange Glow */}
      <div className="absolute top-20 left-0 -z-10 h-64 w-64 rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />

      {/* Purple Glow */}
      <div className="absolute top-40 right-0 -z-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />

      {/* Heading */}
      <div className="relative z-10 mb-8 mt-25">
        <h2 className="text-2xl sm:text-3xl font-bold text-white flex justify-center">
          My Learning Dashboard
        </h2>
        <p className="text-gray-400 mt-1 text-sm sm:text-base flex justify-center">
          Track your enrolled courses and continue learning
        </p>
      </div>

      {/* Courses Section */}
      {mycourse && mycourse.length > 0 ? (
        <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mycourse.map((e) => (
            <MyEnrollCard key={e._id} course={e} />
          ))}
        </div>
      ) : (
        <div className="relative z-10 flex flex-col items-center justify-center mt-20">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076478.png"
            alt="empty"
            className="w-40 mb-5 opacity-70"
          />
          <p className="text-gray-400 text-lg font-medium">
            No courses enrolled yet
          </p>
          <button
            onClick={() => navigate("/courses")}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Browse Courses
          </button>
        </div>
      )}
    </div>
  )
}

export default MyCourse
