
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Play,
  Users,
  Star,
  BookOpen,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import sano1 from "../assets/sano1.jpg";
import TV from "../components/TV";
import usePageTitle from "../hooks/usePageTitle";


const Home = () => {
  usePageTitle("Home");

  return (
    <>
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">

      {/* Background Image */}
      <img
        src={sano1}
        alt="CodeWithSanowar background"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/80" />

      {/* Decorative Effects */}
      <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-orange-500/20 blur-[120px]" />
      <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-purple-600/20 blur-[130px]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-28 pb-12 text-center">

        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-orange-300 backdrop-blur-md mt-20 mb-7">
          <Sparkles size={16} />
          Learn Coding The Right Way
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl font-extrabold tracking-tight leading-[1.15] text-white">
          Welcome to CodeWithSanowar

          {/* <span className="block mt-2 bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">
            CodeWithSanowar
          </span> */}
        </h1>

        {/* Typing Animation */}
        <div className="mt-7 min-h-[55px] text-2xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-white">
          <span className="text-gray-300">Learn  </span>

          <span className="text-orange-400">
            <TypeAnimation
              sequence={[
                "Data Science & GenAI",
                2000,
                "Full-Stack Web Dev",
                2000,
                "Machine Learning",
                2000,
                "C Programming",
                2000,
                "Python & AI",
                2000,
                "C++ & DSA",
                2000,
                "Java",
                2000,
                "React & Next.js",
                2000,
              ]}
              speed={50}
              deletionSpeed={60}
              repeat={Infinity}
            />
          </span>
        </div>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-3xl text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-gray-200">
          Confused about which course to take? We've got you covered!
          Explore our courses and discover the best learning path for you.
          <span className="font-bold text-xl text-black"> CodeWithSanowar </span>
          is my effort to teach coding fundamentals and programming
          techniques in a simple and effective way.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">

          <Link
            to="/courses"
            className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-orange-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-orange-500/40"
          >
            Explore Courses
            <ArrowRight
              size={20}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/about"
            className="flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl border border-white/25 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
          >
            <Play size={18} />
            About Us
          </Link>

        </div>

        {/* Trust Text */}
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-gray-300">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-orange-400" />
            Beginner Friendly
          </span>

          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-orange-400" />
            Practical Learning
          </span>

          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-orange-400" />
            Learn At Your Pace
          </span>
        </div>

        {/* Stats Cards */}
        <div className="mx-auto mt-14 sm:mt-20 grid max-w-3xl grid-cols-3 gap-2 sm:gap-5">

          {/* Courses */}
          <div className="group rounded-xl sm:rounded-2xl border border-white/15 bg-white/10 px-2 py-5 sm:px-6 sm:py-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
            <BookOpen
              size={23}
              className="mx-auto mb-3 text-orange-400 sm:w-7 sm:h-7"
            />
            <h3 className="text-xl sm:text-3xl font-extrabold text-white">
              100+
            </h3>
            <p className="mt-1 text-[11px] sm:text-sm text-gray-300">
              Courses
            </p>
          </div>

          {/* Students */}
          <div className="group rounded-xl sm:rounded-2xl border border-white/15 bg-white/10 px-2 py-5 sm:px-6 sm:py-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
            <Users
              size={23}
              className="mx-auto mb-3 text-orange-400 sm:w-7 sm:h-7"
            />
            <h3 className="text-xl sm:text-3xl font-extrabold text-white">
              500K+
            </h3>
            <p className="mt-1 text-[11px] sm:text-sm text-gray-300">
              Students
            </p>
          </div>

          {/* Rating */}
          <div className="group rounded-xl sm:rounded-2xl border border-white/15 bg-white/10 px-2 py-5 sm:px-6 sm:py-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/15">
            <Star
              size={23}
              className="mx-auto mb-3 text-orange-400 sm:w-7 sm:h-7"
            />
            <h3 className="text-xl sm:text-3xl font-extrabold text-white">
              5.0
            </h3>
            <p className="mt-1 text-[11px] sm:text-sm text-gray-300">
              Rating
            </p>
          </div>

        </div>

      </div>
    </section>
    <TV/>
    </>
    
  );
};

export default Home;
