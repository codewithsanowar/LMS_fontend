import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CourseData } from "../context/CourseContext";

import { Sparkles, ChevronDown, Play, BookOpen, Clock } from "lucide-react";

import axios from "axios";
import toast from "react-hot-toast";
import { UserData } from "../context/UserContext";
import Loading from "../components/Loading";
import usePageTitle from "../hooks/usePageTitle";
import { server } from "../config";

const CourseDescription = ({ user }) => {
  const params = useParams();
  const navigate = useNavigate();
  usePageTitle("CourseDescription");

  const { fetchCourse, course, fetchCourses, fetchMyCourse } = CourseData();

  const { fetchUser } = UserData();

  const [showVideo, setShowVideo] = useState(false);
  const [loading, setLoading] = useState(false);

  const [chapters, setChapters] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [contentLoading, setContentLoading] = useState(true);
  const [openChapter, setOpenChapter] = useState(null);

  // FETCH CHAPTERS
  const fetchChapters = async () => {
    try {
      const { data } = await axios.get(`${server}/api/chapters/${params.id}`);

      setChapters(Array.isArray(data.chapters) ? data.chapters : []);
    } catch (error) {
      console.log("Chapter fetch error:", error.response?.data || error);

      setChapters([]);
    }
  };

  // FETCH LECTURES
  const fetchLectures = async () => {
    try {
      const { data } = await axios.get(`${server}/api/lectutes/${params.id}`);

      setLectures(Array.isArray(data.lectures) ? data.lectures : []);
    } catch (error) {
      console.log("Lecture fetch error:", error.response?.data || error);

      setLectures([]);
    }
  };

  // GET CHAPTER ID FROM LECTURE
  const getLectureChapterId = (lec) => {
    const chapter = lec.chapter || lec.chapterId;

    if (chapter && typeof chapter === "object") {
      return chapter._id || chapter.id;
    }

    return chapter;
  };

  // GET LECTURES BY CHAPTER
  const getLecturesByChapter = (chapterId) => {
    return lectures.filter((lec) => {
      const lectureChapterId = getLectureChapterId(lec);

      return String(lectureChapterId) === String(chapterId);
    });
  };

  // GET CHAPTER DURATION
  const getChapterDuration = (chapterLectures) => {
    return chapterLectures.reduce((total, lec) => {
      return total + (Number(lec.duration) || 0);
    }, 0);
  };

  // FETCH COURSE, CHAPTERS AND LECTURES
  useEffect(() => {
    if (!params.id) return;

    let active = true;

    const loadCourseContent = async () => {
      setContentLoading(true);

      try {
        await Promise.all([
          fetchCourse(params.id),
          fetchChapters(),
          fetchLectures(),
        ]);
      } catch (error) {
        console.log("Course content error:", error);
      } finally {
        if (active) {
          setContentLoading(false);
        }
      }
    };

    loadCourseContent();

    return () => {
      active = false;
    };
  }, [params.id]);

  // RAZORPAY CHECKOUT
  const checkoutHandler = async () => {
    const token = localStorage.getItem("token");

    try {
      setLoading(true);

      // CHECK RAZORPAY SCRIPT
      if (!window.Razorpay) {
        toast.error("Razorpay is not loaded. Please refresh the page.");
        setLoading(false);
        return;
      }

      const {
        data: { order },
      } = await axios.post(
        `${server}/api/course/checkout/${params.id}`,
        {},
        {
          headers: { token },
        },
      );

      const options = {
        key: "rzp_test_Taod8SUPgVyxHH",
        amount: order.amount,
        currency: "INR",
        name: "CodeWithSanowar",

        image:
          "https://res.cloudinary.com/bpkd0vhd/image/upload/v1789144443/ChatGPT_Image_Sep_3_2026_10_33_29_AM.png",

        description: "Learn with us",
        order_id: order.id,

        handler: async function (response) {
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
            response;

          try {
            const { data } = await axios.post(
              `${server}/api/verification/${params.id}`,
              {
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
              },
              {
                headers: { token },
              },
            );

            await fetchUser();
            await fetchCourses();
            await fetchMyCourse();

            toast.success(data.message);

            setLoading(false);

            navigate(`/payment-success/${razorpay_payment_id}`);
          } catch (error) {
            toast.error(
              error.response?.data?.message || "Payment verification failed",
            );

            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },

        theme: {
          color: "#080808",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        toast.error(response.error?.description || "Payment failed");

        setLoading(false);
      });

      razorpay.open();
    } catch (error) {
      console.log("Checkout error:", error);

      toast.error(error.response?.data?.message || "Unable to start checkout");

      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  const isPurchased = user?.subscription?.some(
    (id) => String(id?._id || id) === String(course?._id),
  );

  return (
    <>
      <div className="relative isolate min-h-screen overflow-hidden bg-[#080808] px-4 sm:px-6 py-10">
        {/* BACKGROUND */}
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse at 15% 10%, rgba(249,115,22,0.15), transparent 35%),
              radial-gradient(ellipse at 85% 30%, rgba(147,51,234,0.13), transparent 35%),
              radial-gradient(ellipse at 50% 100%, rgba(249,115,22,0.08), transparent 40%)
            `,
          }}
        />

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

        <div className="absolute top-20 left-0 -z-10 h-72 w-92 rounded-full bg-orange-500/10 blur-[130px]" />
        <div className="absolute top-40 right-0 -z-10 h-72 w-92 rounded-full bg-purple-600/10 blur-[130px]" />

        {course && (
          <div className="relative z-10 max-w-8xl mx-auto pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
              {/* LEFT CONTENT */}
              <div className="lg:col-span-2 text-white">
                {/* COURSE TITLE */}
                <div className="mb-8">
                  <span className="inline-flex items-center gap-2 text-orange-400 text-sm font-semibold mb-4">
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                    Premium Learning Experience
                  </span>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-5 leading-tight">
                    {course.title}
                  </h1>

                  <p className="text-gray-300 text-lg font-medium mb-3">
                    Master {course.title}
                  </p>

                  <p className="text-gray-400 leading-7 max-w-2xl">
                    {course.description}
                  </p>
                </div>

                {/* COURSE INFORMATION */}
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <div className="flex items-center gap-2 bg-[#252525] border border-white/10 rounded-xl px-4 py-2.5 shadow-lg">
                    <Sparkles size={17} className="text-white" />
                    <span className="text-emerald-400 font-medium">
                      Instructor:
                    </span>
                    <span className="text-white font-bold">
                      {course.createdBy}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 bg-[#252525] border border-white/10 rounded-xl px-4 py-2.5 shadow-lg">
                    <Sparkles size={17} className="text-white" />
                    <span className="text-emerald-400 font-medium">
                      Duration:
                    </span>
                    <span className="text-white font-bold">
                      {course.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 bg-[#252525] border border-white/10 rounded-xl px-4 py-2.5 shadow-lg">
                    <Sparkles size={17} className="text-white" />
                    <span className="text-emerald-400 font-medium">
                      Language:
                    </span>
                    <span className="text-white font-bold">
                      {course.language}
                    </span>
                  </div>
                </div>

                {/* WHAT YOU WILL LEARN */}
                <div
                  className="rounded-2xl border border-white/10 shadow-md p-5 mb-8 sm:p-7"
                  style={{
                    background: `
                      radial-gradient(ellipse at 15% 10%, rgba(249,115,22,0.13), transparent 35%),
                      radial-gradient(ellipse at 85% 30%, rgba(147,51,234,0.12), transparent 35%),
                      #111111
                    `,
                  }}
                >
                  <h3 className="text-xl font-extrabold text-white mb-6">
                    What you'll learn
                  </h3>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    {[
                      "Learn important concepts step by step.",
                      "Improve your practical coding skills.",
                      "Build real-world projects.",
                      "Learn at your own pace.",
                    ].map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-gray-300 text-sm sm:text-base"
                      >
                        <span className="text-orange-400 text-xl font-bold shrink-0">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* COURSE STRUCTURE */}
                <div className="mb-16 relative">
                  {/* HEADING */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-8 h-[2px] bg-orange-500 rounded-full" />

                        <span className="text-orange-400 text-xs font-bold uppercase tracking-[0.25em]">
                          Your Learning Journey
                        </span>
                      </div>

                      <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                        Course{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300">
                          Structure
                        </span>
                      </h2>

                      <p className="text-gray-400 text-sm mt-2">
                        Explore every chapter and master your skills step by
                        step.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400 bg-white/[0.05] border border-white/10 rounded-full px-4 py-2 w-fit">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      {chapters.length} Chapters Available
                    </div>
                  </div>

                  {/* LOADING */}
                  {contentLoading ? (
                    <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 text-center">
                      <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />

                      <p className="text-gray-400 text-sm">
                        Preparing your learning experience...
                      </p>
                    </div>
                  ) : chapters.length > 0 ? (
                    <div className="relative">
                      <div className="absolute -inset-3 bg-orange-500/[0.04] blur-3xl rounded-3xl pointer-events-none" />

                      <div className="relative bg-[#101010] border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
                        <div className="h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

                        {chapters.map((chapter, index) => {
                          const chapterLectures = getLecturesByChapter(
                            chapter._id,
                          );

                          const isOpen = openChapter === chapter._id;

                          const totalDuration =
                            getChapterDuration(chapterLectures);

                          return (
                            <div
                              key={chapter._id || index}
                              className={`group border-b border-white/[0.07] last:border-b-0 transition-all duration-300 ${
                                isOpen
                                  ? "bg-white/[0.025]"
                                  : "hover:bg-white/[0.025]"
                              }`}
                            >
                              {/* CHAPTER HEADER */}
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenChapter(isOpen ? null : chapter._id)
                                }
                                aria-expanded={isOpen}
                                className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-5 sm:py-6 text-left transition-all duration-300"
                              >
                                <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                                  <div
                                    className={`relative w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center font-extrabold text-sm transition-all duration-300 ${
                                      isOpen
                                        ? "bg-gradient-to-br from-orange-400 to-orange-600 text-black shadow-lg shadow-orange-500/20"
                                        : "bg-white/[0.06] border border-white/10 text-orange-400 group-hover:border-orange-500/40 group-hover:bg-orange-500/10"
                                    }`}
                                  >
                                    {String(index + 1).padStart(2, "0")}
                                  </div>

                                  <div className="min-w-0">
                                    <h3
                                      className={`font-bold text-sm sm:text-base transition-colors duration-300 ${
                                        isOpen
                                          ? "text-orange-400"
                                          : "text-gray-200 group-hover:text-white"
                                      }`}
                                    >
                                      {chapter.title}
                                    </h3>
                                  </div>
                                </div>

                                {/* DETAILS */}
                                <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                                  {chapterLectures.length > 0 ? (
                                    <div className="hidden sm:flex items-center gap-2 text-gray-400 text-xs sm:text-sm">
                                      <span className="bg-white/[0.06] border border-white/10 rounded-full px-3 py-1.5">
                                        {chapterLectures.length} Lectures
                                      </span>

                                      <span className="text-orange-400 font-medium">
                                        {totalDuration > 0
                                          ? `${totalDuration} min`
                                          : "Duration unavailable"}
                                      </span>
                                    </div>
                                  ) : (
                                    <span className="text-[10px] sm:text-xs text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 sm:px-3 py-1.5 rounded-full">
                                      Coming Soon
                                    </span>
                                  )}

                                  <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                                      isOpen
                                        ? "rotate-180 bg-orange-500 border-orange-500 text-black"
                                        : "border-white/10 text-gray-400 group-hover:border-orange-500/50 group-hover:text-orange-400"
                                    }`}
                                  >
                                    <ChevronDown size={17} />
                                  </div>
                                </div>
                              </button>

                              {/* MOBILE DETAILS */}
                              <div className="flex sm:hidden items-center gap-2 px-4 pb-4 -mt-2 ml-[52px]">
                                {chapterLectures.length > 0 && (
                                  <>
                                    <span className="text-xs text-gray-500">
                                      {chapterLectures.length} Lectures
                                    </span>

                                    <span className="text-gray-700">•</span>

                                    <span className="text-xs text-orange-400">
                                      {totalDuration > 0
                                        ? `${totalDuration} min`
                                        : "Duration unavailable"}
                                    </span>
                                  </>
                                )}
                              </div>

                              {/* EXPANDED CONTENT */}
                              <div
                                className={`grid transition-all duration-500 ease-in-out ${
                                  isOpen
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <div className="mx-4 sm:mx-6 mb-5 rounded-xl bg-[#080808] border border-white/[0.07] overflow-hidden">
                                    {/* CONTENT HEADER */}
                                    <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/[0.07] bg-white/[0.025]">
                                      <div className="flex items-center gap-2">
                                        <BookOpen
                                          size={14}
                                          className="text-orange-400"
                                        />

                                        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
                                          Chapter Content
                                        </span>
                                      </div>

                                      <span className="text-xs text-gray-500">
                                        {chapterLectures.length} Lessons
                                      </span>
                                    </div>

                                    {/* LECTURES */}
                                    {chapterLectures.length > 0 ? (
                                      <div className="divide-y divide-white/[0.05]">
                                        {chapterLectures.map(
                                          (lec, lecIndex) => (
                                            <div
                                              key={lec._id || lecIndex}
                                              className="group/lecture flex items-center justify-between gap-3 px-4 sm:px-5 py-4 hover:bg-orange-500/[0.06] transition-all duration-300"
                                            >
                                              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                                                <div className="w-9 h-9 shrink-0 rounded-3xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-gray-400 group-hover/lecture:bg-orange-500 group-hover/lecture:border-orange-500 group-hover/lecture:text-black transition-all duration-300">
                                                  <Play
                                                    size={14}
                                                    fill="currentColor"
                                                  />
                                                </div>

                                                <div className="min-w-0">
                                                  <p className="text-gray-300 text-sm font-medium group-hover/lecture:text-white transition-colors truncate">
                                                    {lec.title}
                                                  </p>
                                                </div>
                                              </div>

                                              {/* DURATION */}
                                              <div className="flex items-center gap-2 shrink-0">
                                                {Number(lec.duration) > 0 && (
                                                  <span className="flex items-center gap-1 text-gray-500 text-xs bg-white/[0.04] px-2.5 py-1.5 rounded-md">
                                                    <Clock size={12} />
                                                    {lec.duration} min
                                                  </span>
                                                )}

                                                <ChevronDown
                                                  size={14}
                                                  className="text-gray-700 -rotate-90 group-hover/lecture:text-orange-400 transition-colors"
                                                />
                                              </div>
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    ) : (
                                      <div className="py-10 px-4 text-center">
                                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-3">
                                          <Sparkles
                                            className="text-orange-400"
                                            size={21}
                                          />
                                        </div>

                                        <p className="text-gray-300 text-sm font-semibold">
                                          Something exciting is coming!
                                        </p>

                                        <p className="text-gray-500 text-xs mt-2">
                                          Lectures will be uploaded soon.
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#101010] border border-white/10 rounded-2xl p-8 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-4">
                        <Sparkles className="text-orange-400" size={24} />
                      </div>

                      <h3 className="text-white font-bold text-lg">
                        Course chapters coming soon
                      </h3>

                      <p className="text-gray-500 text-sm mt-2">
                        We are preparing the learning content for you.
                      </p>
                    </div>
                  )}
                </div>

                {/* COURSE DESCRIPTION */}
                <div className="mb-10">
                  <h2 className="text-2xl font-bold mb-8">
                    Course <span className="text-orange-500">Description</span>
                  </h2>

                  <h3 className="text-xl font-bold mb-4">{course.title}</h3>

                  <p className="text-gray-400 leading-8 mb-6">
                    {course.description}
                  </p>
                </div>
              </div>

              {/* RIGHT PURCHASE CARD */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-24 bg-white rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-gray-200">
                  {/* COURSE IMAGE */}
                  <div className="relative overflow-hidden group">
                    <img
                      src={
                        course?.image
                          ? `${server}/${course.image}`
                          : "/placeholder-course.png"
                      }
                      alt={course?.title || "Course image"}
                      className="w-full h-52 sm:h-64 lg:h-auto object-cover lg:object-contain"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder-course.png";
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

                    {/* VIDEO BUTTON */}
                    <button
                      type="button"
                      onClick={() => setShowVideo(true)}
                      className="absolute inset-0 flex items-center justify-center"
                      aria-label="Play course preview"
                    >
                      <div className="w-15 h-15 sm:w-20 sm:h-20 rounded-full bg-black/70 flex items-center justify-center shadow-xl hover:bg-black/85 hover:scale-110 transition-all duration-300">
                        <Play
                          size={40}
                          fill="white"
                          className="text-white sm:w-12 sm:h-12"
                        />
                      </div>
                    </button>
                  </div>

                  {/* CARD CONTENT */}
                  <div className="p-5 sm:p-6 text-gray-800">
                    <div className="mb-5">
                      <p className="text-xl font-semibold text-gray-600 mb-2">
                        Get lifetime access to this course
                      </p>

                      <div className="flex items-center gap-3 flex-wrap">
                        <h2 className="text-3xl font-extrabold text-black">
                          ₹{course.price}
                        </h2>

                        {course.oldprice && (
                          <span className="text-gray-600 line-through text-lg">
                            ₹{course.oldprice}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* BUY BUTTON */}
                    {isPurchased ? (
                      <>
                        <button
                          onClick={() =>
                            navigate(`/course/lecture/${course._id}`)
                          }
                          className="w-full py-4 rounded-lg cursor-pointer bg-black hover:bg-gray-900 text-white font-bold transition-all duration-300"
                        >
                          Watch Now
                        </button>

                        <p className="text-sm text-gray-500 text-center mt-3 font-medium">
                          You have already purchased this course.
                        </p>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={checkoutHandler}
                          disabled={loading}
                          className="w-full py-4 cursor-pointer rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-blue-500/20 disabled:opacity-60"
                        >
                          Enroll Now
                        </button>

                        <p className="text-sm text-gray-600 text-center mt-3 font-medium">
                          Purchase this course to get access
                        </p>
                      </>
                    )}

                    {/* WHAT'S INCLUDED */}
                    <div className="mt-7">
                      <h3 className="text-xl text-black font-bold mb-4">
                        What's in the course?
                      </h3>

                      <ul className="space-y-3 text-md text-gray-800">
                        {[
                          "Lifetime access to course content.",
                          "Step-by-step learning experience.",
                          "Practical coding lessons.",
                          "Learn at your own pace.",
                          "Access from anywhere.",
                        ].map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-green-600">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* MOBILE FIXED BUTTON */}
                    <div className="lg:hidden  fixed bottom-0 left-0 right-0 z-50 bg-black px-4 py-3 border-t border-white/10">
                      {isPurchased ? (
                        <button
                          onClick={() =>
                            navigate(`/course/lecture/${course._id}`)
                          }
                          className="w-full py-4 rounded-lg cursor-pointer  bg-white hover:bg-gray-200 text-black font-bold transition-all duration-300"
                        >
                          Watch Now
                        </button>
                      ) : (
                        <button
                          onClick={checkoutHandler}
                          disabled={loading}
                          className="w-full py-4 rounded-xl bg-white hover:bg-gray-300 text-black text-xl font-bold transition-all duration-300 disabled:opacity-60"
                        >
                          Enroll Now
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIDEO POPUP MODAL */}
        {showVideo && course && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setShowVideo(false)}
          >
            <div
              className="relative w-full max-w-5xl mt-20 bg-black rounded-2xl border border-white/20 shadow-2xl p-2"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowVideo(false)}
                className="absolute -top-12 right-0 mr-3 w-10 h-10 mt-15 rounded-full border border-white/90 text-white text-2xl flex items-center justify-center hover:bg-white/20 transition"
                aria-label="Close video"
              >
                &times;
              </button>

              <video
                src={`${server}/${course?.video}`}
                controls
                autoPlay
                playsInline
                className="w-full aspect-video rounded-xl bg-black"
              >
                Your browser does not support video playback.
              </video>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CourseDescription;
