import React from "react";
import {
  ArrowRight,
  Sparkles,
  Target,
  Eye,
  Heart,
  Users,
  BookOpen,
  Award,
  Zap,
  GraduationCap,
  CheckCircle2,
  Quote,
  Play,
  Globe,
  Rocket,
} from "lucide-react";

import tvhero from "../assets/tvhero.png";

const About = () => {
  const stats = [
    { number: "10K+", label: "Active Learners", icon: Users },
    { number: "50+", label: "Premium Courses", icon: BookOpen },
    { number: "25+", label: "Expert Mentors", icon: GraduationCap },
    { number: "95%", label: "Student Satisfaction", icon: Award },
  ];

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "Our mission is to make quality education accessible to everyone and empower learners with practical skills that create real-world opportunities.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "We envision a world where anyone can learn, grow, and build a successful career through innovative and accessible digital education.",
    },
    {
      icon: Heart,
      title: "Our Passion",
      description:
        "We believe in learning by doing. Our passion is helping students transform their curiosity into confidence, creativity, and success.",
    },
  ];

  const features = [
    "Industry-focused learning experience",
    "Expert-led practical courses",
    "Learn anytime, anywhere",
    "Real-world projects and assignments",
    "Lifetime learning opportunities",
    "A community that grows together",
  ];

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#080808] text-white">
      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-20 left-[-10%] h-[400px] w-[400px] rounded-full bg-orange-600/15 blur-[150px]" />
        <div className="absolute top-[30%] right-[-10%] h-[450px] w-[450px] rounded-full bg-purple-600/15 blur-[160px]" />
        <div className="absolute bottom-0 left-[30%] h-[350px] w-[350px] rounded-full bg-orange-500/10 blur-[140px]" />
      </div>

      <div
        className="absolute inset-0 -z-10 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      {/* HERO SECTION */}
      <section className="relative px-5 pt-24 pb-24 sm:px-10 lg:px-20 lg:pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* LEFT CONTENT */}
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-400">
                <Sparkles size={16} />
                Discover Our Story
              </div>

              <h1 className="text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                We Build
                <span className="block">Dreams Into</span>
                <span className="block bg-gradient-to-r from-orange-400 via-orange-500 to-purple-500 bg-clip-text text-transparent">
                  Reality.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                Welcome to a place where curiosity meets opportunity. We are
                building more than an online learning platform — we are creating
                a community of future innovators, developers, and creators.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="/courses"
                  className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 px-7 py-4 font-bold shadow-lg shadow-orange-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-orange-500/40"
                >
                  Explore Courses
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                    <Play size={18} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Learn & Grow</p>
                    <p className="text-xs text-gray-500">
                      Your journey starts here
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-orange-500/20 to-purple-600/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#191919] to-[#0d0d0d] p-6 shadow-2xl sm:p-9">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">THE FUTURE OF</p>
                    <h3 className="mt-1 text-xl font-bold">Learning</h3>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                    <Rocket size={25} />
                  </div>
                </div>

                <div className="relative my-10 flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#111111]">
                  <div className="absolute h-64 w-64 rounded-full border border-orange-500/20" />
                  <div className="absolute h-48 w-48 rounded-full border border-purple-500/30" />
                  <div className="absolute h-32 w-32 rounded-full bg-gradient-to-br from-orange-500 to-purple-600 opacity-20 blur-2xl" />

                  <div className="group relative flex h-90 w-90 items-center justify-center">
                    {/* OUTER GLOW */}
                    <div className="absolute inset-0 rounded-[35px] bg-gradient-to-br from-orange-500 via-purple-500 to-orange-500 opacity-50 blur-2xl transition-all duration-500 group-hover:opacity-90 group-hover:blur-3xl" />

                    {/* ROTATING BORDER */}
                    <div className="absolute inset-0 rounded-[35px] bg-gradient-to-br from-orange-400 via-purple-500 to-orange-500 opacity-80 transition-transform duration-700 group-hover:rotate-6" />

                    {/* MAIN GLASS CARD */}
                    <div className="relative flex h-[calc(100%-3px)] w-[calc(100%-3px)] items-center justify-center overflow-hidden rounded-[33px] border border-white/20 bg-gradient-to-br from-[#21150f] via-[#17111e] to-[#0d0d0d] shadow-[0_20px_60px_rgba(249,115,22,0.2)] backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105">
                      {/* BACKGROUND LIGHT */}
                      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-500/30 blur-3xl" />
                      <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-purple-500/30 blur-3xl" />

                      {/* IMAGE */}
                      <img
                        src={tvhero}
                        alt="Learning Illustration"
                        className="relative z-10 h-full w-full object-contain p-3 drop-shadow-[0_10px_20px_rgba(249,115,22,0.35)] transition-all duration-700 group-hover:scale-110 group-hover:rotate-3"
                      />

                      {/* SHINE EFFECT */}
                      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                    </div>

                    {/* FLOATING ORANGE DOT */}
                    <div className="absolute -right-2 -top-2 h-5 w-5 animate-pulse rounded-full border-2 border-[#080808] bg-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.9)]" />

                    {/* FLOATING PURPLE DOT */}
                    <div className="absolute -bottom-2 -left-2 h-4 w-4 animate-pulse rounded-full bg-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.9)]" />
                  </div>

                  <div className="absolute left-5 top-8 rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl">
                    <BookOpen className="text-purple-400" size={24} />
                  </div>

                  <div className="absolute bottom-8 right-5 rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl">
                    <Zap className="text-orange-400" size={24} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-2xl font-black text-orange-400">Learn</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Build your knowledge
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-2xl font-black text-purple-400">Grow</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Create your future
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#171717] p-4 shadow-xl sm:flex">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/15 text-green-400">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold">Learn with Confidence</p>
                  <p className="text-xs text-gray-500">Every step matters</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="border-y border-white/[0.07] bg-white/[0.02] px-5 py-14 sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={index} className="group text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 transition-all group-hover:scale-110 group-hover:bg-orange-500/20">
                  <Icon size={23} />
                </div>
                <h3 className="text-3xl font-black sm:text-4xl">
                  {item.number}
                </h3>
                <p className="mt-2 text-sm text-gray-500">{item.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="px-5 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-orange-500/10 to-purple-500/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#111111] p-8 sm:p-12">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-purple-600 shadow-lg shadow-orange-500/20">
                <Globe size={30} />
              </div>

              <h3 className="text-3xl font-black leading-tight sm:text-4xl">
                Education is the
                <span className="text-orange-400"> key </span>
                to unlocking your potential.
              </h3>

              <div className="mt-10 h-px bg-gradient-to-r from-orange-500/50 to-transparent" />

              <div className="mt-7 flex items-center gap-3">
                <Sparkles className="text-orange-400" size={20} />
                <p className="text-sm font-semibold text-gray-300">
                  Learn Today. Lead Tomorrow.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-orange-400">
              Who We Are
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              More Than Just
              <span className="block bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                An Education Platform.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-400">
              We are a passionate team dedicated to changing the way people
              learn. Our platform brings together quality education, practical
              experience, and innovative teaching methods to help learners
              achieve their goals.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              Whether you are starting your journey or upgrading your
              professional skills, we provide the resources and guidance you
              need to move forward with confidence.
            </p>

            <div className="mt-8 space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-orange-400"
                  />
                  <span className="text-sm text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION / VISION / PASSION */}
      <section className="relative border-y border-white/[0.06] bg-white/[0.02] px-5 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-orange-400">
              What Drives Us
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              Our Core <span className="text-orange-400">Values.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-500">
              Everything we do is guided by our commitment to making learning
              meaningful, accessible, and impactful.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={index}
                  className="group rounded-3xl border border-white/10 bg-[#111111] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/40 hover:bg-[#151515]"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/20 to-purple-500/20 text-orange-400 transition-all group-hover:scale-110">
                    <Icon size={28} />
                  </div>

                  <h3 className="mb-4 text-2xl font-bold">{value.title}</h3>

                  <p className="leading-7 text-gray-500">{value.description}</p>

                  <div className="mt-8 h-1 w-12 rounded-full bg-gradient-to-r from-orange-500 to-purple-500 transition-all duration-300 group-hover:w-24" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="px-5 py-24 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-5xl text-center">
          <Quote className="mx-auto mb-7 text-orange-400" size={42} />

          <h2 className="text-3xl font-black leading-snug sm:text-5xl">
            "The beautiful thing about learning is that nobody can take it away
            from you."
          </h2>

          <p className="mt-7 text-sm font-bold uppercase tracking-[3px] text-orange-400">
            Keep Learning. Keep Growing.
          </p>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 pb-24 sm:px-10 lg:px-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-orange-500/20 bg-gradient-to-br from-[#1b100b] via-[#171017] to-[#100d19] px-7 py-16 text-center sm:px-14">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange-500/15 blur-[100px]" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-purple-500/20 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
              <Rocket size={28} />
            </div>

            <h2 className="text-3xl font-black sm:text-5xl">
              Ready to Start Your
              <span className="block mt-2 bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                Learning Journey?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
              Your future is created by what you learn today. Take the first
              step towards your dreams and unlock your true potential.
            </p>

            <a
              href="/courses"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 px-8 py-4 font-bold shadow-xl shadow-orange-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-orange-500/40"
            >
              Start Learning Now
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
