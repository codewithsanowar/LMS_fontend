
import React from "react";
import { Link } from "react-router-dom";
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
import usePageTitle from "../hooks/usePageTitle";

const stats = [
  {
    number: "10K+",
    label: "Active Learners",
    icon: Users,
  },
  {
    number: "50+",
    label: "Premium Courses",
    icon: BookOpen,
  },
  {
    number: "25+",
    label: "Expert Mentors",
    icon: GraduationCap,
  },
  {
    number: "95%",
    label: "Student Satisfaction",
    icon: Award,
  },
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

const About = () => {
  usePageTitle("About");
  return (
    <main className="relative isolate min-h-screen w-full max-w-full overflow-x-hidden bg-[#080808] text-white">

      {/* BACKGROUND EFFECTS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-20 left-[-10%] h-[250px] w-[250px] rounded-full bg-orange-600/15 blur-[120px] sm:h-[400px] sm:w-[400px] sm:blur-[150px]" />

        <div className="absolute right-[-10%] top-[30%] h-[280px] w-[280px] rounded-full bg-purple-600/15 blur-[130px] sm:h-[450px] sm:w-[450px] sm:blur-[160px]" />

        <div className="absolute bottom-0 left-[30%] h-[250px] w-[250px] rounded-full bg-orange-500/10 blur-[120px] sm:h-[350px] sm:w-[350px] sm:blur-[140px]" />
      </div>

      {/* GRID BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      {/* ==========================================
          HERO SECTION
      ========================================== */}
      <section className="relative px-4 pb-16 pt-16 sm:px-10 sm:pb-24 sm:pt-24 lg:px-20 lg:pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* LEFT CONTENT */}
            <div className="min-w-0">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-medium text-orange-400 sm:mb-7 sm:text-sm">
                <Sparkles size={16} aria-hidden="true" />
                Discover Our Story
              </div>

              <h1 className="text-[clamp(38px,8vw,72px)] font-black leading-[1.12] tracking-tight">
                We Build

                <span className="block">
                  Dreams Into
                </span>

                <span className="block bg-gradient-to-r from-orange-400 via-orange-500 to-purple-500 bg-clip-text text-transparent">
                  Reality.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:mt-7 sm:text-lg sm:leading-8">
                Welcome to a place where curiosity meets opportunity.
                We are building more than an online learning platform —
                we are creating a community of future innovators,
                developers, and creators.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">

                <Link
                  to="/courses"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 px-5 py-3 text-sm font-bold shadow-lg shadow-orange-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-orange-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] sm:gap-3 sm:px-7 sm:py-4 sm:text-base"
                >
                  Explore Courses

                  <ArrowRight
                    size={19}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 sm:px-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
                    <Play
                      size={18}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-bold">
                      Learn & Grow
                    </p>

                    <p className="text-xs text-gray-500">
                      Your journey starts here
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative mx-auto w-full max-w-lg min-w-0">

              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-orange-500/20 to-purple-600/20 blur-3xl sm:-inset-5 sm:rounded-[35px]"
              />

              <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-[#191919] to-[#0d0d0d] p-4 shadow-2xl sm:rounded-[30px] sm:p-9">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 sm:text-sm">
                      THE FUTURE OF
                    </p>

                    <h2 className="mt-1 text-lg font-bold sm:text-xl">
                      Learning
                    </h2>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 sm:h-12 sm:w-12 sm:rounded-2xl">
                    <Rocket size={25} aria-hidden="true" />
                  </div>
                </div>

                {/* HERO IMAGE CARD */}
                <div className="relative my-7 flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#111111] sm:my-10 sm:rounded-3xl">

                  <div
                    aria-hidden="true"
                    className="absolute h-64 w-64 rounded-full border border-orange-500/20"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute h-48 w-48 rounded-full border border-purple-500/30"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute h-32 w-32 rounded-full bg-gradient-to-br from-orange-500 to-purple-600 opacity-20 blur-2xl"
                  />

                  <div className="group relative flex h-[75%] w-[75%] max-h-[360px] max-w-[360px] items-center justify-center">

                    {/* OUTER GLOW */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[25px] bg-gradient-to-br from-orange-500 via-purple-500 to-orange-500 opacity-50 blur-2xl transition-all duration-500 motion-safe:group-hover:opacity-90 motion-safe:group-hover:blur-3xl sm:rounded-[35px]"
                    />

                    {/* GRADIENT BORDER */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[25px] bg-gradient-to-br from-orange-400 via-purple-500 to-orange-500 opacity-80 transition-transform duration-700 motion-safe:group-hover:rotate-6 sm:rounded-[35px]"
                    />

                    {/* MAIN GLASS CARD */}
                    <div className="relative flex h-[calc(100%-3px)] w-[calc(100%-3px)] items-center justify-center overflow-hidden rounded-[23px] border border-white/20 bg-gradient-to-br from-[#21150f] via-[#17111e] to-[#0d0d0d] shadow-[0_20px_60px_rgba(249,115,22,0.2)] backdrop-blur-xl transition-all duration-500 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-105 sm:rounded-[33px]">

                      <div
                        aria-hidden="true"
                        className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-orange-500/30 blur-3xl"
                      />

                      <div
                        aria-hidden="true"
                        className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-purple-500/30 blur-3xl"
                      />

                      <img
                        src={tvhero}
                        alt="Illustration representing learning and creativity"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="relative z-10 h-full w-full object-contain p-3 drop-shadow-[0_10px_20px_rgba(249,115,22,0.35)] transition-transform duration-700 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-3"
                      />

                      {/* SHINE EFFECT */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 motion-safe:group-hover:translate-x-full"
                      />
                    </div>

                    {/* FLOATING DOTS */}
                    <div
                      aria-hidden="true"
                      className="absolute -right-2 -top-2 h-4 w-4 rounded-full border-2 border-[#080808] bg-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.9)] motion-safe:animate-pulse sm:h-5 sm:w-5"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute -bottom-2 -left-2 h-3 w-3 rounded-full bg-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.9)] motion-safe:animate-pulse sm:h-4 sm:w-4"
                    />
                  </div>

                  {/* FLOATING ICONS */}
                  <div className="absolute left-3 top-5 rounded-xl border border-white/10 bg-white/[0.06] p-2 backdrop-blur-xl sm:left-5 sm:top-8 sm:p-3">
                    <BookOpen
                      className="text-purple-400"
                      size={24}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="absolute bottom-5 right-3 rounded-xl border border-white/10 bg-white/[0.06] p-2 backdrop-blur-xl sm:bottom-8 sm:right-5 sm:p-3">
                    <Zap
                      className="text-orange-400"
                      size={24}
                      aria-hidden="true"
                    />
                  </div>

                </div>

                {/* LEARN AND GROW */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:rounded-2xl sm:p-4">
                    <p className="text-xl font-black text-orange-400 sm:text-2xl">
                      Learn
                    </p>

                    <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                      Build your knowledge
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:rounded-2xl sm:p-4">
                    <p className="text-xl font-black text-purple-400 sm:text-2xl">
                      Grow
                    </p>

                    <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                      Create your future
                    </p>
                  </div>

                </div>
              </div>

              {/* FLOATING CONFIDENCE CARD */}
              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#171717] p-4 shadow-xl sm:flex">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/15 text-green-400">
                  <CheckCircle2 size={24} aria-hidden="true" />
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Learn with Confidence
                  </p>

                  <p className="text-xs text-gray-500">
                    Every step matters
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          STATS SECTION
      ========================================== */}
      <section className="border-y border-white/[0.07] bg-white/[0.02] px-4 py-12 sm:px-10 sm:py-14 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-9 sm:gap-8 lg:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group text-center"
              >
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 transition-all group-hover:scale-110 group-hover:bg-orange-500/20 sm:h-12 sm:w-12">
                  <Icon size={23} aria-hidden="true" />
                </div>

                <h3 className="text-2xl font-black sm:text-4xl">
                  {item.number}
                </h3>

                <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                  {item.label}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* ==========================================
          WHO WE ARE
      ========================================== */}
      <section className="px-4 py-16 sm:px-10 sm:py-24 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* LEFT CARD */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-orange-500/10 to-purple-500/10 blur-2xl sm:-inset-4"
            />

            <div className="relative rounded-2xl border border-white/10 bg-[#111111] p-5 sm:rounded-3xl sm:p-12">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-purple-600 shadow-lg shadow-orange-500/20 sm:mb-8 sm:h-16 sm:w-16">
                <Globe size={30} aria-hidden="true" />
              </div>

              <h3 className="text-2xl font-black leading-tight sm:text-4xl">
                Education is the
                <span className="text-orange-400"> key </span>
                to unlocking your potential.
              </h3>

              <div className="mt-8 h-px bg-gradient-to-r from-orange-500/50 to-transparent sm:mt-10" />

              <div className="mt-6 flex items-center gap-3 sm:mt-7">
                <Sparkles
                  className="shrink-0 text-orange-400"
                  size={20}
                  aria-hidden="true"
                />

                <p className="text-xs font-semibold text-gray-300 sm:text-sm">
                  Learn Today. Lead Tomorrow.
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[3px] text-orange-400 sm:text-sm sm:tracking-[4px]">
              Who We Are
            </p>

            <h2 className="text-[clamp(32px,6vw,50px)] font-black leading-tight">
              More Than Just

              <span className="block bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                An Education Platform.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-gray-400 sm:mt-7 sm:leading-8">
              We are a passionate team dedicated to changing the way
              people learn. Our platform brings together quality
              education, practical experience, and innovative teaching
              methods to help learners achieve their goals.
            </p>

            <p className="mt-5 text-sm leading-7 text-gray-400 sm:leading-8">
              Whether you are starting your journey or upgrading your
              professional skills, we provide the resources and guidance
              you need to move forward with confidence.
            </p>

            {/* FEATURES */}
            <div className="mt-8 space-y-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={19}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-orange-400"
                  />

                  <span className="text-sm leading-6 text-gray-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          MISSION / VISION / PASSION
      ========================================== */}
      <section className="relative border-y border-white/[0.06] bg-white/[0.02] px-4 py-16 sm:px-10 sm:py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center sm:mb-16">
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-orange-400 sm:text-sm sm:tracking-[4px]">
              What Drives Us
            </p>

            <h2 className="text-3xl font-black sm:text-5xl">
              Our Core <span className="text-orange-400">Values.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500">
              Everything we do is guided by our commitment to making
              learning meaningful, accessible, and impactful.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">

            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="group rounded-2xl border border-white/10 bg-[#111111] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/40 hover:bg-[#151515] sm:rounded-3xl sm:p-8"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/20 to-purple-500/20 text-orange-400 transition-all group-hover:scale-110 sm:mb-7 sm:h-14 sm:w-14">
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <h3 className="mb-4 text-xl font-bold sm:text-2xl">
                    {value.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-500">
                    {value.description}
                  </p>

                  <div
                    aria-hidden="true"
                    className="mt-8 h-1 w-12 rounded-full bg-gradient-to-r from-orange-500 to-purple-500 transition-all duration-300 group-hover:w-24"
                  />
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* ==========================================
          QUOTE SECTION
      ========================================== */}
      <section className="px-4 py-16 sm:px-10 sm:py-24 lg:px-20">
        <div className="mx-auto max-w-5xl text-center">

          <Quote
            className="mx-auto mb-7 text-orange-400"
            size={42}
            aria-hidden="true"
          />

          <blockquote className="text-[clamp(25px,5vw,48px)] font-black leading-snug">
            "The beautiful thing about learning is that nobody can
            take it away from you."
          </blockquote>

          <p className="mt-6 text-xs font-bold uppercase tracking-[2px] text-orange-400 sm:mt-7 sm:text-sm sm:tracking-[3px]">
            Keep Learning. Keep Growing.
          </p>

        </div>
      </section>

      {/* ==========================================
          CALL TO ACTION
      ========================================== */}
      <section className="px-4 pb-16 sm:px-10 sm:pb-24 lg:px-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[24px] border border-orange-500/20 bg-gradient-to-br from-[#1b100b] via-[#171017] to-[#100d19] px-5 py-12 text-center sm:rounded-[30px] sm:px-14 sm:py-16">

          <div
            aria-hidden="true"
            className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange-500/15 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-purple-500/20 blur-[100px]"
          />

          <div className="relative">

            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400 sm:h-14 sm:w-14">
              <Rocket size={28} aria-hidden="true" />
            </div>

            <h2 className="text-[clamp(28px,5vw,48px)] font-black">
              Ready to Start Your?

              <span className="mt-2 block bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                Learning Journey?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400">
              Your future is created by what you learn today. Take the
              first step towards your dreams and unlock your true potential.
            </p>

            <Link
              to="/courses"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 px-6 py-3 text-sm font-bold shadow-xl shadow-orange-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-orange-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] sm:mt-9 sm:gap-3 sm:px-8 sm:py-4 sm:text-base"
            >
              Start Learning Now

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
};

export default About;
