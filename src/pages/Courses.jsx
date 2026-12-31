
import React from 'react'
import { CourseData } from '../context/CourseContext'
import CourseCard from '../components/CourseCard';
import usePageTitle from '../hooks/usePageTitle';

const Courses = () => {
  const { courses } = CourseData();
  usePageTitle("Courses");

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#080808] py-6 px-3 sm:px-6 md:px-5">

      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 pointer-events-none"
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
      <h1 className="relative z-10 text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-white mb-6 mt-20 sm:mb-10">
        Premium <span className="text-orange-500">Courses</span>
      </h1>

      {/* Grid */}
      <div className="
        relative z-10
        grid
        gap-4
        sm:gap-6
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
      ">
        {
          courses && courses.length > 0 ? (
            courses.map((e) => (
              <CourseCard key={e._id} course={e} />
            ))
          ) : (
            <p className="text-center col-span-full text-gray-400 mt-10">
              No Courses Yet!
            </p>
          )
        }
      </div>

    </div>
  );
};

export default Courses
