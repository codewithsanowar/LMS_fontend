
import React, { useEffect, useState } from "react";
import Layout from "./Utils/Layout";
import { useNavigate } from "react-router-dom";
import { CourseData } from "../context/CourseContext";
import CourseCard from "../components/CourseCard";
import toast from "react-hot-toast";
import axios from "axios";


import {
  X,
  Plus,
  BookOpen,
  Upload,
  Image as ImageIcon,
  Video,
  Trash2,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { server } from "../config";

const AdminCourses = ({ user }) => {
  const navigate = useNavigate();
  const { courses, fetchCourses } = CourseData();

  const [open, setOpen] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);

  // Form state
  const initialForm = {
    title: "",
    description: "",
    category: "",
    createdBy: "",
    duration: "",
    language: "",
    price: "",
    oldprice: "",
  };

  const [form, setForm] = useState(initialForm);

  // File state
  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);

  const [imagePrev, setImagePrev] = useState("");
  const [videoPrev, setVideoPrev] = useState("");

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Image preview
  useEffect(() => {
    if (!image) {
      setImagePrev("");
      return;
    }

    const url = URL.createObjectURL(image);
    setImagePrev(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  // Video preview
  useEffect(() => {
    if (!video) {
      setVideoPrev("");
      return;
    }

    const url = URL.createObjectURL(video);
    setVideoPrev(url);

    return () => URL.revokeObjectURL(url);
  }, [video]);

  // Admin protection
  useEffect(() => {
    if (user && user.role !== "admin") {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  // Don't render for non-admin users
  if (user && user.role !== "admin") return null;

  // Reset form
  const resetForm = () => {
    setForm(initialForm);
    setImage(null);
    setVideo(null);
  };

  // Close modal
  const closeModal = () => {
    if (btnLoading) return;

    setOpen(false);
    resetForm();
  };

  // File validation
  const validateFiles = () => {
    if (!image) {
      toast.error("Please select a course image");
      return false;
    }

    if (!image.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      return false;
    }

    if (!video) {
      toast.error("Please select a course video");
      return false;
    }

    const allowedVideoTypes = [
      "video/mp4",
      "video/webm",
      "video/quicktime",
    ];

    if (!allowedVideoTypes.includes(video.type)) {
      toast.error("Only MP4, WEBM and MOV videos are allowed");
      return false;
    }

    return true;
  };

  // Submit course
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (btnLoading) return;

    const {
      title,
      description,
      category,
      createdBy,
      duration,
      language,
      price,
      oldprice,
    } = form;

    // Validate required fields
    if (
      !title.trim() ||
      !description.trim() ||
      !category.trim() ||
      !createdBy.trim() ||
      !duration.trim() ||
      !language.trim()
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Validate prices
    const currentPrice = Number(price);
    const previousPrice = Number(oldprice);

    if (
      price === "" ||
      oldprice === "" ||
      !Number.isFinite(currentPrice) ||
      !Number.isFinite(previousPrice) ||
      currentPrice <= 0 ||
      previousPrice <= 0
    ) {
      toast.error("Please enter valid course prices");
      return;
    }

    if (previousPrice < currentPrice) {
      toast.error("Old price must be greater than current price");
      return;
    }

    // Validate files
    if (!validateFiles()) return;

    try {
      setBtnLoading(true);

      const myForm = new FormData();

      myForm.append("title", title.trim());
      myForm.append("description", description.trim());
      myForm.append("category", category.trim());
      myForm.append("createdBy", createdBy.trim());
      myForm.append("duration", duration.trim());
      myForm.append("language", language.trim());
      myForm.append("price", String(currentPrice));
      myForm.append("oldprice", String(previousPrice));

      myForm.append("image", image);
      myForm.append("video", video);

      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("Please login again");
        navigate("/login");
        return;
      }

      const { data } = await axios.post(
        `${server}/api/course/new`,
        myForm,
        {
          headers: {
            token,
          },
          timeout: 120000,
        }
      );

      toast.success(
        data.message || "Course created successfully"
      );

      await fetchCourses();

      resetForm();
      setOpen(false);

    } catch (error) {
      console.error("Create Course Error:", error);

      const message =
        error.response?.data?.message ||
        (error.code === "ECONNABORTED"
          ? "Upload timed out. Please try again."
          : "Unable to create course. Please try again.");

      toast.error(message);

    } finally {
      setBtnLoading(false);
    }
  };

  // Styling
  const inputClass =
    "w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/10 disabled:opacity-50";

  const labelClass =
    "block text-sm font-semibold text-gray-300 mb-2";

  return (
    <Layout>
      <div className="space-y-7">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>
            <div className="flex items-center gap-2 text-orange-400 text-xs font-bold tracking-widest mb-2">
              <Sparkles size={15} />
              ADMIN CONTROL CENTER
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
              All <span className="text-orange-500">Courses</span>
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Manage, create and organize your learning courses.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center justify-center gap-2 cursor-pointer px-5 py-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.03] transition-all duration-300"
          >
            <Plus size={20} />
            Add New Course
          </button>

        </div>

        {/* Course Summary */}
        <div className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 bg-white/[0.03]">

          <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
            <BookOpen size={25} className="text-orange-400" />
          </div>

          <div>
            <p className="text-gray-400 text-xs font-medium">
              Total Courses
            </p>

            <h2 className="text-2xl font-extrabold text-white">
              {courses?.length || 0}
            </h2>
          </div>

        </div>

        {/* Courses */}
        <div>

          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Your Courses
            </h2>

            <span className="text-xs text-gray-500">
              {courses?.length || 0} Courses Available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">

            {courses?.length > 0 ? (
              courses.map((course) => (
                <div
                  key={course._id}
                  className="hover:-translate-y-1 transition duration-300"
                >
                  <CourseCard course={course} />
                </div>
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 rounded-2xl border border-dashed border-white/10 bg-white/[0.02]">

                <div className="h-20 w-20 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-5">
                  <GraduationCap
                    size={40}
                    className="text-orange-400"
                  />
                </div>

                <h3 className="text-white text-xl font-bold">
                  No Courses Yet!
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Start building your learning platform.
                </p>

                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="mt-5 px-5 py-2.5 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
                >
                  Create Your First Course
                </button>

              </div>
            )}

          </div>
        </div>

      </div>

      {/* Create Course Modal */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">

          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={closeModal}
          />

          {/* Modal */}
          <div className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#101012] shadow-2xl shadow-black/60">

            {/* Background Glow */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-orange-500/10 to-transparent pointer-events-none" />

            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between p-5 sm:p-6 border-b border-white/10 bg-[#101012]/95 backdrop-blur-xl">

              <div className="flex items-center gap-3">

                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center">
                  <BookOpen size={23} className="text-white" />
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    Create New Course
                  </h2>

                  <p className="text-xs text-gray-500 mt-1">
                    Add your course information below
                  </p>
                </div>

              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={btnLoading}
                className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-gray-400 hover:text-white hover:bg-red-500/20 transition disabled:opacity-50"
              >
                <X size={21} />
              </button>

            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="relative p-5 sm:p-6 space-y-5"
            >

              {/* Title */}
              <div>
                <label className={labelClass}>
                  Course Title *
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Enter course title"
                  value={form.title}
                  onChange={handleChange}
                  className={inputClass}
                  maxLength={150}
                  required
                  disabled={btnLoading}
                />
              </div>

              {/* Description */}
              <div>
                <label className={labelClass}>
                  Course Description *
                </label>

                <textarea
                  name="description"
                  placeholder="Write course description..."
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={5000}
                  className={`${inputClass} resize-none`}
                  required
                  disabled={btnLoading}
                />
              </div>

              {/* Category and Instructor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className={labelClass}>
                    Category *
                  </label>

                  <input
                    type="text"
                    name="category"
                    placeholder="e.g. Development"
                    value={form.category}
                    onChange={handleChange}
                    className={inputClass}
                    required
                    disabled={btnLoading}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Instructor Name *
                  </label>

                  <input
                    type="text"
                    name="createdBy"
                    placeholder="Instructor name"
                    value={form.createdBy}
                    onChange={handleChange}
                    className={inputClass}
                    required
                    disabled={btnLoading}
                  />
                </div>

              </div>

              {/* Duration and Language */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className={labelClass}>
                    Duration *
                  </label>

                  <input
                    type="text"
                    name="duration"
                    placeholder="e.g. 8 weeks"
                    value={form.duration}
                    onChange={handleChange}
                    className={inputClass}
                    required
                    disabled={btnLoading}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Language *
                  </label>

                  <input
                    type="text"
                    name="language"
                    placeholder="Hindi / English"
                    value={form.language}
                    onChange={handleChange}
                    className={inputClass}
                    required
                    disabled={btnLoading}
                  />
                </div>

              </div>

              {/* Pricing */}
              <div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="h-1 w-6 rounded-full bg-orange-500" />

                  <h3 className="text-white font-bold">
                    Course Pricing
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>
                    <label className={labelClass}>
                      Current Price (₹) *
                    </label>

                    <input
                      type="number"
                      name="price"
                      min="1"
                      step="0.01"
                      placeholder="e.g. 999"
                      value={form.price}
                      onChange={handleChange}
                      className={inputClass}
                      required
                      disabled={btnLoading}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Old Price (₹) *
                    </label>

                    <input
                      type="number"
                      name="oldprice"
                      min="1"
                      step="0.01"
                      placeholder="e.g. 1999"
                      value={form.oldprice}
                      onChange={handleChange}
                      className={inputClass}
                      required
                      disabled={btnLoading}
                    />
                  </div>

                </div>
              </div>

              {/* Course Media */}
              <div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="h-1 w-6 rounded-full bg-purple-500" />

                  <h3 className="text-white font-bold">
                    Course Media
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* Image */}
                  <div>

                    <label className={labelClass}>
                      <span className="flex items-center gap-2">
                        <ImageIcon size={16} className="text-orange-400" />
                        Course Image *
                      </span>
                    </label>

                    <label className="flex flex-col items-center justify-center min-h-36 p-4 rounded-xl border border-dashed border-white/20 bg-white/[0.03] hover:border-orange-500/50 hover:bg-orange-500/[0.04] cursor-pointer transition-all">

                      <Upload size={25} className="text-orange-400 mb-2" />

                      <span className="text-sm text-gray-300 font-medium text-center break-all">
                        {image ? image.name : "Choose Course Image"}
                      </span>

                      <span className="text-xs text-gray-500 mt-1">
                        JPG, PNG, WEBP
                      </span>

                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        disabled={btnLoading}
                        onChange={(e) => {
                          const file = e.target.files?.[0];

                          if (file) {
                            const allowed = [
                              "image/jpeg",
                              "image/png",
                              "image/webp",
                            ];

                            if (!allowed.includes(file.type)) {
                              toast.error("Only JPG, PNG and WEBP images are allowed");
                            } else {
                              setImage(file);
                            }
                          }

                          e.target.value = "";
                        }}
                      />

                    </label>

                    {imagePrev && (
                      <div className="relative mt-3">

                        <img
                          src={imagePrev}
                          alt="Course preview"
                          className="w-full h-36 object-cover rounded-xl border border-white/10"
                        />

                        <button
                          type="button"
                          onClick={() => setImage(null)}
                          disabled={btnLoading}
                          className="absolute top-2 right-2 p-2 rounded-lg bg-black/70 text-white hover:bg-red-500 transition"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    )}

                  </div>

                  {/* Video */}
                  <div>

                    <label className={labelClass}>
                      <span className="flex items-center gap-2">
                        <Video size={16} className="text-purple-400" />
                        Course Video *
                      </span>
                    </label>

                    <label className="flex flex-col items-center justify-center min-h-36 p-4 rounded-xl border border-dashed border-white/20 bg-white/[0.03] hover:border-purple-500/50 hover:bg-purple-500/[0.04] cursor-pointer transition-all">

                      <Upload size={25} className="text-purple-400 mb-2" />

                      <span className="text-sm text-gray-300 font-medium text-center break-all">
                        {video ? video.name : "Choose Course Video"}
                      </span>

                      <span className="text-xs text-gray-500 mt-1">
                        MP4, WEBM, MOV
                      </span>

                      <input
                        type="file"
                        accept="video/mp4,video/webm,video/quicktime"
                        className="hidden"
                        disabled={btnLoading}
                        onChange={(e) => {
                          const file = e.target.files?.[0];

                          if (file) {
                            const allowed = [
                              "video/mp4",
                              "video/webm",
                              "video/quicktime",
                            ];

                            if (!allowed.includes(file.type)) {
                              toast.error("Only MP4, WEBM and MOV videos are allowed");
                            } else {
                              setVideo(file);
                            }
                          }

                          e.target.value = "";
                        }}
                      />

                    </label>

                    {videoPrev && (
                      <div className="relative mt-3">

                        <video
                          src={videoPrev}
                          controls
                          preload="metadata"
                          className="w-full h-36 rounded-xl border border-white/10 bg-black object-contain"
                        />

                        <button
                          type="button"
                          onClick={() => setVideo(null)}
                          disabled={btnLoading}
                          className="absolute top-2 right-2 p-2 rounded-lg bg-black/70 text-white hover:bg-red-500 transition"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    )}

                  </div>

                </div>
              </div>

              {/* Submit */}
              <div className="pt-3 border-t border-white/10">

                <button
                  type="submit"
                  disabled={btnLoading}
                  className="w-full flex cursor-pointer items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold shadow-lg shadow-orange-500/20 hover:from-orange-500 hover:to-purple-600 hover:shadow-orange-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >

                  {btnLoading ? (
                    <>
                      <span className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating Course...
                    </>
                  ) : (
                    <>
                      <Plus size={20} />
                      Create Course
                    </>
                  )}

                </button>

                <p className="text-center text-xs text-gray-500 mt-3">
                  Please check all details before creating your course.
                </p>

              </div>

            </form>

          </div>
        </div>
      )}

    </Layout>
  );
};

export default AdminCourses;
