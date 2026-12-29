import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Play,
  Sparkles,
  Terminal,
  Layers,
  ChevronRight,
  GraduationCap,
  Rocket,
} from "lucide-react";

import tvhero from "../assets/tvhero.png";

const TV = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const courses = [
    {
      number: "01",
      title: "Full Stack Development",
      description:
        "Master frontend, backend, databases and build real-world applications.",
      icon: Code2,
      tag: "MOST POPULAR",
    },
    {
      number: "02",
      title: "Data Structures & Algorithms",
      description:
        "Build strong problem-solving skills and prepare for technical interviews.",
      icon: Terminal,
      tag: "CAREER READY",
    },
    {
      number: "03",
      title: "Frontend Development",
      description:
        "Create beautiful, responsive and interactive websites using modern tools.",
      icon: Layers,
      tag: "BEGINNER FRIENDLY",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Start Learning",
      description: "Understand the concepts from scratch.",
      icon: GraduationCap,
    },
    {
      number: "02",
      title: "Practice & Build",
      description: "Turn knowledge into practical experience.",
      icon: Terminal,
    },
    {
      number: "03",
      title: "Grow Your Skills",
      description: "Challenge yourself with bigger projects.",
      icon: Rocket,
    },
  ];

  return (
    <main className="w-full max-w-full overflow-x-hidden bg-[#f4f5ef] text-[#101710] font-sans">

      {/* REAL WORLD PRACTICE SECTION */}
      <section className="relative overflow-hidden bg-[#080d09] px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-[1%] lg:py-24">

        {/* Background Glow */}
        <div className="absolute left-1/2 top-20 h-64 w-64 -translate-x-1/2 rounded-full bg-green-500/10 blur-[120px]" />

        {/* Heading */}
        <div className="relative z-10 mx-auto max-w-3xl text-center">

          <span className="text-xs font-extrabold tracking-[3px] text-green-500">
            LEARN BY DOING
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Code Smarter with
            <span className="mt-2 block text-green-500">
              Real-World Practice
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            At CodeWithSanowar, you don't just learn code, you engage in
            practical exercises that reflect real-world scenarios.
            From beginner-friendly lessons to advanced courses,
            we prepare you for real-world projects.
          </p>
        </div>

        {/* IMAGE CARDS */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 xl:grid-cols-3">

          {/* CARD 1 */}
          <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111a13] shadow-xl transition duration-500 hover:-translate-y-3 hover:border-green-500/50 hover:shadow-[0_15px_50px_rgba(34,197,94,0.12)]">

            <div className="relative h-56 overflow-hidden sm:h-64 md:h-70">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900"
                alt="Web development team"
                className="h-full w-full object-cover transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              <span className="absolute bottom-4 left-4 rounded-full border border-green-400/30 bg-black/60 px-4 py-2 text-xs font-bold text-green-400 backdrop-blur-md">
                01 / DEVELOPMENT
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="text-xl font-extrabold transition group-hover:text-green-400">
                Web Development
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Learn HTML, CSS, JavaScript and modern frameworks to
                build responsive websites and web applications.
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-bold text-green-500">
                  BUILD WEBSITES
                </span>

                <Code2 className="text-green-500 transition group-hover:rotate-12" size={22} />
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111a13] shadow-xl transition duration-500 hover:-translate-y-3 hover:border-green-500/50 hover:shadow-[0_15px_50px_rgba(34,197,94,0.12)]">

            <div className="relative h-56 overflow-hidden sm:h-64 md:h-70">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
                alt="Data science programming workspace"
                className="h-full w-full object-cover transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              <span className="absolute bottom-4 left-4 rounded-full border border-green-400/30 bg-black/60 px-4 py-2 text-xs font-bold text-green-400 backdrop-blur-md">
                02 / TECHNOLOGY
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="text-xl font-extrabold transition group-hover:text-green-400">
                Data Science & AI
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Master Python, data analysis, machine learning and
                artificial intelligence with hands-on projects.
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-bold text-green-500">
                  EXPLORE AI
                </span>

                <Terminal className="text-green-500 transition group-hover:rotate-12" size={22} />
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111a13] shadow-xl transition duration-500 hover:-translate-y-3 hover:border-green-500/50 hover:shadow-[0_15px_50px_rgba(34,197,94,0.12)] sm:col-span-2 xl:col-span-1">

            <div className="relative h-56 overflow-hidden sm:h-64 md:h-70">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
                alt="Software engineer working on algorithms"
                className="h-full w-full object-cover transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              <span className="absolute bottom-4 left-4 rounded-full border border-green-400/30 bg-black/60 px-4 py-2 text-xs font-bold text-green-400 backdrop-blur-md">
                03 / PROBLEM SOLVING
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="text-xl font-extrabold transition group-hover:text-green-400">
                Data Structures & Algorithms
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Learn DSA, improve problem-solving skills and prepare
                for technical interviews at top companies.
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-bold text-green-500">
                  MASTER DSA
                </span>

                <Layers className="text-green-500 transition group-hover:rotate-12" size={22} />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* HERO SECTION */}
      <section
        id="home"
        className="px-4 pt-12 sm:px-8 sm:pt-16 lg:px-[7%]"
      >

        <div className="flex flex-wrap items-center gap-3 text-[9px] font-extrabold tracking-[1.5px] text-gray-500 sm:text-xs sm:tracking-[2px]">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-600" />
          THE NEXT GENERATION OF DEVELOPERS STARTS HERE
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-7 xl:mt-10 xl:flex-row xl:items-end xl:gap-9">

          <h1 className="font-sans text-[clamp(42px,8vw,105px)] font-extrabold leading-[1.05] tracking-[-0.055em] sm:leading-[0.98] sm:tracking-[-0.065em]">
            Don't just learn
            <br />
            <span className="text-[#89978b]">to code.</span> Learn to
            <br />
            <span className="text-[#087b42]">create.</span>
          </h1>

          <div className="max-w-md pb-0 xl:pb-25">
            <p className="text-sm font-bold leading-7 text-gray-500 sm:text-base sm:leading-8">
              Turn your curiosity into real-world skills. Learn programming,
              build amazing projects and become the developer you've always
              wanted to be.
            </p>
          </div>
        </div>

        {/* HERO IMAGE */}
        <div className="relative mx-auto mt-8 flex min-h-[220px] w-full items-center justify-center sm:mt-12 sm:min-h-[350px] lg:min-h-[480px]">

          <div className="absolute h-[65%] w-[65%] rounded-full bg-green-600/15 blur-[100px]" />

          <div className="absolute left-0 top-[10%] z-10 hidden animate-bounce items-center gap-2 rounded-xl border border-green-100 bg-white/90 px-3 py-2 text-[10px] font-bold text-green-900 shadow-xl backdrop-blur-md sm:flex sm:px-4 sm:py-3 sm:text-xs">
            <Sparkles size={18} />
            Think. Code. Create.
          </div>

          <div className="absolute bottom-[15%] right-0 z-10 hidden animate-pulse items-center gap-2 rounded-xl border border-green-100 bg-white/90 px-3 py-2 text-[10px] font-bold text-green-900 shadow-xl backdrop-blur-md sm:flex sm:px-4 sm:py-3 sm:text-xs">
            <Code2 size={19} />
            Build Your Future
          </div>

          <img
            src={tvhero}
            alt="CodeWithSanowar coding computer"
            className="relative z-0 w-full max-h-[570px] object-contain mix-blend-multiply animate-float transform-gpu transition-transform duration-700 hover:scale-105"
          />

          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[7px] font-extrabold tracking-wider text-gray-500 sm:text-[10px]">
            <span>01 / YOUR CODING JOURNEY</span>
            <span className="flex items-center gap-1">
              STARTS RIGHT HERE <ArrowUpRight size={14} />
            </span>
          </div>
        </div>

        {/* HERO BOTTOM */}
        <div className="mt-8 grid grid-cols-1 gap-5 border-t border-gray-300 py-7 sm:grid-cols-2 md:grid-cols-4">

          {[
            ["01", "LEARN THE FUNDAMENTALS"],
            ["02", "BUILD REAL PROJECTS"],
            ["03", "BECOME INDUSTRY READY"],
          ].map(([number, title]) => (
            <div key={number} className="flex items-center gap-3">
              <strong className="text-xl text-green-700">{number}</strong>
              <span className="text-[9px] font-extrabold tracking-wider text-gray-500 sm:text-[10px]">
                {title}
              </span>
            </div>
          ))}

          <span className="text-center text-[10px] font-bold tracking-widest text-gray-500 md:text-right">
            SCROLL TO EXPLORE ↓
          </span>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden bg-[#063d26] px-3 py-5 text-white sm:py-6">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-12">
          {["LEARN", "BUILD", "CREATE", "REPEAT"].map((item) => (
            <React.Fragment key={item}>
              <span className="font-sans text-base font-extrabold tracking-widest sm:text-2xl">
                {item}
              </span>
              <Code2 className="text-green-300" size={22} />
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="px-4 py-16 sm:px-8 sm:py-20 lg:px-[7%] lg:py-24"
      >

        <div className="flex items-center gap-3 text-xs font-extrabold tracking-[2px] text-gray-500">
          <span className="text-2xl text-green-700">✳</span>
          WHO WE ARE
        </div>

        <div className="mt-8 flex flex-col justify-between gap-8 lg:mt-10 lg:flex-row lg:items-end lg:gap-10">

          <h2 className="text-[clamp(34px,6vw,78px)] font-extrabold leading-[1.08] tracking-[-2px] sm:tracking-[-4px]">
            We don't just teach
            <br />
            <span className="text-green-700">coding.</span> We build
            <br />
            future developers.
          </h2>

          <div className="max-w-sm">
            <p className="text-sm leading-8 text-gray-500">
              Welcome to CodeWithSanowar — a place where beginners become
              builders, ideas become products and learning becomes an exciting
              journey.
            </p>

            <a
              href="#courses"
              className="mt-6 inline-flex items-center gap-2 font-bold text-green-700"
            >
              Discover our approach <ArrowUpRight size={19} />
            </a>
          </div>
        </div>

        {/* STATS */}
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-8 border-t border-gray-300 pt-8 sm:mt-20 sm:gap-8 sm:pt-10 md:grid-cols-4">
          {[
            ["100%", "Practical Learning"],
            ["24/7", "Learn At Your Pace"],
            ["∞", "Possibilities To Create"],
            ["01", "Your New Beginning"],
          ].map(([number, label]) => (
            <div key={label}>
              <h3 className="text-3xl font-extrabold text-[#063d26] sm:text-5xl">
                {number}
              </h3>
              <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section
        id="courses"
        className="bg-[#e9eee7] px-4 py-16 sm:px-8 sm:py-20 lg:px-[7%] lg:py-24"
      >

        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">

          <div>
            <div className="flex items-center gap-3 text-xs font-extrabold tracking-[2px] text-gray-500">
              <span className="text-2xl text-green-700">✳</span>
              WHAT YOU CAN LEARN
            </div>

            <h2 className="mt-6 text-[clamp(34px,6vw,75px)] font-extrabold leading-[1.08] tracking-[-2px] sm:mt-8 sm:tracking-[-3px]">
              Choose your path.
              <br />
              <span className="text-green-700">Build your future.</span>
            </h2>
          </div>

          <Link
            to="/courses"
            className="flex w-fit items-center gap-3 rounded-lg border border-gray-400 px-5 py-3 text-sm font-bold transition hover:bg-[#063d26] hover:text-white"
          >
            All Courses <ArrowUpRight size={19} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 xl:grid-cols-3">

          {courses.map((course) => {
            const Icon = course.icon;

            return (
              <article
                key={course.number}
                className="group flex min-h-[300px] flex-col rounded-xl border border-[#dce3d9] bg-[#f8f9f5] p-5 transition duration-300 hover:-translate-y-2 hover:border-green-400 hover:shadow-xl sm:min-h-[330px] sm:p-7"
              >

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400">
                    {course.number} / 03
                  </span>

                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#e1f0e3] text-green-700 transition group-hover:bg-[#063d26] group-hover:text-white">
                    <Icon size={24} />
                  </div>
                </div>

                <span className="mt-8 w-fit rounded bg-green-100 px-3 py-2 text-[9px] font-extrabold tracking-widest text-green-800">
                  {course.tag}
                </span>

                <h3 className="mt-5 text-xl font-extrabold tracking-tight sm:text-2xl">
                  {course.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {course.description}
                </p>

                <Link
                  to="/courses"
                  className="mt-auto flex items-center gap-2 pt-7 text-sm font-extrabold text-green-700"
                >
                  Explore Course
                  <ChevronRight
                    size={19}
                    className="transition group-hover:translate-x-2"
                  />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section
        id="journey"
        className="grid grid-cols-1 gap-10 bg-[#063d26] px-4 py-16 text-white sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:px-[7%] lg:py-24"
      >

        <div>
          <div className="flex items-center gap-3 text-xs font-extrabold tracking-[2px] text-green-200">
            <span className="text-2xl">✳</span>
            YOUR JOURNEY STARTS NOW
          </div>

          <h2 className="mt-8 text-[clamp(35px,5.5vw,72px)] font-extrabold leading-[1.08] tracking-[-2px] sm:mt-10 sm:tracking-[-3px]">
            From your first
            <br />
            line of code to
            <br />
            <span className="text-[#92dba4]">your dream career.</span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-7 text-green-100/70 sm:mt-8 sm:leading-8">
            Every expert was once a beginner. Start learning today, practice
            every day and create something extraordinary.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#c6edcd] px-5 py-3 text-sm font-extrabold text-[#063d26] transition hover:-translate-y-1 hover:bg-white sm:mt-9 sm:gap-3 sm:px-6 sm:py-4 sm:text-base"
          >
            Start Learning Now <ArrowUpRight size={20} />
          </Link>
        </div>

        <div className="flex flex-col justify-center">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="flex items-center gap-3 border-b border-white/20 py-6 sm:gap-5 sm:py-8"
              >
                <span className="text-2xl font-bold text-green-300">
                  {step.number}
                </span>

                <div className="flex-1">
                  <h3 className="text-lg font-extrabold sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs text-green-100/70">
                    {step.description}
                  </p>
                </div>

                <Icon size={27} className="shrink-0 text-green-300" />
              </div>
            );
          })}
        </div>
      </section>

    </main>
  );
};

export default TV;