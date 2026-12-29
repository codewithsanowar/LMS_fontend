import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { server } from "../main";
import Loading from "../components/Loading";
import toast from "react-hot-toast";
import { Play, SquareCheck, ChevronDown, ChevronUp } from "lucide-react";
import { CiCirclePlus } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";

const Lecture = ({ user }) => {
  const [lectures, setLectures] = useState([]);
  const [lecture, setLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lecLoading, setLecLoading] = useState(false);

  const [course, setCourse] = useState(null);

  const [chapters, setChapters] = useState([]);
  const [showChapter, setShowChapter] = useState(false);
  const [chapterTitle, setChapterTitle] = useState("");

  const [showLecturePopup, setShowLecturePopup] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState(null);

  const [openChapter, setOpenChapter] = useState(null);

  const [completedLectures, setCompletedLectures] = useState([]);
  const [progressLoading, setProgressLoading] = useState(false);

  const params = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [video, setVideo] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);

  // ================= FETCH LECTURES =================

  const fetchLectures = async () => {
    try {
      const { data } = await axios.get(`${server}/api/lectutes/${params.id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      const lectureData = Array.isArray(data.lectures) ? data.lectures : [];

      setLectures(lectureData);
    } catch (err) {
      console.log("Fetch Lectures Error:", err.response?.data || err);
      setLectures([]);
      toast.error("Failed to load lectures");
    } finally {
      setLoading(false);
    }
  };

  // ================= FETCH SINGLE LECTURE =================

  const fetchLecture = async (id) => {
    setLecLoading(true);

    try {
      const { data } = await axios.get(`${server}/api/lecture/${id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      setLecture(data.lecture || null);
    } catch (err) {
      console.log("Fetch Single Lecture Error:", err.response?.data || err);
      toast.error("Failed to load lecture");
    } finally {
      setLecLoading(false);
    }
  };

  // ================= FETCH CHAPTERS =================

  const fetchChapters = async () => {
    try {
      const { data } = await axios.get(`${server}/api/chapters/${params.id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      setChapters(Array.isArray(data.chapters) ? data.chapters : []);
    } catch (err) {
      console.log("Fetch Chapters Error:", err.response?.data || err);
      setChapters([]);
    }
  };

  // ================= FETCH PROGRESS =================

  const fetchProgress = async () => {
    try {
      const { data } = await axios.get(`${server}/api/progress/${params.id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      const completed = Array.isArray(data.completedLectures)
        ? data.completedLectures.map((item) =>
            String(typeof item === "object" && item !== null ? item._id : item),
          )
        : [];

      setCompletedLectures(completed);
    } catch (err) {
      console.log("Fetch Progress Error:", err.response?.data || err);
    }
  };

  // ================= FETCH COURSE =================

  const fetchCourseData = async () => {
    try {
      const { data } = await axios.get(`${server}/api/course/${params.id}`);

      setCourse(data.course || null);
    } catch (err) {
      console.log("Fetch Course Error:", err.response?.data || err);
    }
  };
  

  // ================= DELETE CHAPTER =================

const deleteChapterHandler = async (id) => {
  if (!window.confirm("Are you sure you want to delete this chapter?")) {
    return;
  }

  try {
    const { data } = await axios.delete(
      `${server}/api/chapter/${id}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    toast.success(data.message || "Chapter deleted successfully");

    await fetchChapters();
    await fetchLectures();

    if (openChapter === id) {
      setOpenChapter(null);
    }
  } catch (err) {
    console.log("Delete Chapter Error:", err.response?.data || err);
    toast.error(err.response?.data?.message || "Failed to delete chapter");
  }
};


  // ================= MARK COMPLETE =================

  const markLectureComplete = async (lectureId) => {
    const id = String(lectureId);

    if (completedLectures.includes(id) || progressLoading) {
      return;
    }

    setCompletedLectures((prev) => (prev.includes(id) ? prev : [...prev, id]));

    setProgressLoading(true);

    try {
      const { data } = await axios.post(
        `${server}/api/progress/${params.id}`,
        { lectureId: id },
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        },
      );

      if (Array.isArray(data.completedLectures)) {
        setCompletedLectures(
          data.completedLectures.map((item) =>
            String(typeof item === "object" ? item._id : item),
          ),
        );
      }

      toast.success("Lecture completed!");
    } catch (err) {
      console.log("Mark Complete Error:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Failed to save progress");
      await fetchProgress();
    } finally {
      setProgressLoading(false);
    }
  };

  // ================= UNMARK COMPLETE =================

  const unmarkLectureComplete = async (lectureId) => {
    const id = String(lectureId);

    if (progressLoading) return;

    setCompletedLectures((prev) => prev.filter((item) => String(item) !== id));

    setProgressLoading(true);

    try {
      const { data } = await axios.delete(
        `${server}/api/progress/${params.id}`,
        {
          data: { lectureId: id },
          headers: {
            token: localStorage.getItem("token"),
          },
        },
      );

      if (Array.isArray(data.completedLectures)) {
        setCompletedLectures(
          data.completedLectures.map((item) =>
            String(typeof item === "object" ? item._id : item),
          ),
        );
      }

      toast.success("Lecture completion removed");
    } catch (err) {
      console.log("Unmark Complete Error:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Failed to update progress");
      await fetchProgress();
    } finally {
      setProgressLoading(false);
    }
  };

  // ================= GROUP LECTURES BY CHAPTER =================

  const getLecturesByChapter = (chapterId) => {
    return lectures.filter((lec) => {
      const lectureChapter = lec.chapter;

      const lectureChapterId =
        lectureChapter && typeof lectureChapter === "object"
          ? lectureChapter._id
          : lectureChapter;

      return String(lectureChapterId) === String(chapterId);
    });
  };

  // ================= COURSE PROGRESS =================

  const totalLessons = lectures.length;

  const totalCompleted = completedLectures.filter((id) =>
    lectures.some((lec) => String(lec._id) === String(id)),
  ).length;

  const overallPercent = totalLessons
    ? Math.round((totalCompleted / totalLessons) * 100)
    : 0;

  // ================= ADD CHAPTER =================

  const addChapterHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        `${server}/api/course/${params.id}`,
        { title: chapterTitle },
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        },
      );

      toast.success(data.message);

      setShowChapter(false);
      setChapterTitle("");

      await fetchChapters();
    } catch (err) {
      console.log("Add Chapter Error:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Failed to add chapter");
    }
  };

  // ================= VIDEO FILE =================

  const changeVideoHandler = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setVideo(file);
    }
  };

  // ================= ADD LECTURE =================

  const submitHandles = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !duration || !video) {
      toast.error("Please fill all fields and select a video");
      return;
    }

    if (!selectedChapter) {
      toast.error("Please select a chapter");
      return;
    }

    setBtnLoading(true);

    const formData = new FormData();

    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("duration", duration);
    formData.append("video", video);

    try {
      const { data } = await axios.post(
        `${server}/api/course/${selectedChapter}/lecture`,
        formData,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        },
      );

      toast.success(data.message);

      setShowLecturePopup(false);
      setTitle("");
      setDescription("");
      setDuration("");
      setVideo("");
      setSelectedChapter(null);

      await fetchLectures();
      await fetchChapters();
      await fetchProgress();
    } catch (err) {
      console.log("Add Lecture Error:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Failed to add lecture");
    } finally {
      setBtnLoading(false);
    }
  };

  // ================= DELETE LECTURE =================

  const deleteHandler = async (id) => {
    if (confirm("Are you sure you want to delete this lecture?")) {
      try {
        const { data } = await axios.delete(`${server}/api/lecture/${id}`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });

        toast.success(data.message);

        if (String(lecture?._id) === String(id)) {
          setLecture(null);
        }

        await fetchLectures();
        await fetchProgress();
      } catch (err) {
        console.log(err);
        toast.error(err.response?.data?.message || "Failed to delete lecture");
      }
    }
  };

  // ================= INITIAL DATA =================

  useEffect(() => {
    setLoading(true);
    setLecture(null);
    setCompletedLectures([]);

    fetchLectures();
    fetchChapters();
    fetchProgress();
    fetchCourseData();
  }, [params.id]);

  // ================= SUBSCRIPTION CHECK =================

  useEffect(() => {
    if (
      user &&
      user.role !== "admin" &&
      !user.subscription?.some((id) => String(id) === String(params.id))
    ) {
      navigate("/");
    }
  }, [user, params.id, navigate]);

  if (
    user &&
    user.role !== "admin" &&
    !user.subscription?.some((id) => String(id) === String(params.id))
  ) {
    return null;
  }

  // ================= UI =================

  return (
    <>
      {/* ADD CHAPTER POPUP */}

      {showChapter && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#171717] border border-white/10 w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-orange-500/10">
            <h2 className="font-bold mb-5 text-xl text-white">Add Chapter</h2>

            <form onSubmit={addChapterHandler} className="space-y-4">
              <input
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                placeholder="Chapter Title"
                required
                className="w-full bg-[#242424] border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 cursor-pointer bg-gradient-to-r from-orange-600 to-orange-500 text-white py-3 rounded-xl font-bold hover:from-orange-500 hover:to-purple-600 transition-all duration-300"
                >
                  Add Chapter
                </button>

                <button
                  type="button"
                  onClick={() => setShowChapter(false)}
                  className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD LECTURE POPUP */}

      {showLecturePopup && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#171717] border border-white/10 w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-orange-500/10 max-h-[90vh] overflow-y-auto">
            <h2 className="font-bold mb-5 cursor-pointer text-xl text-white">Add Lecture</h2>

            <form onSubmit={submitHandles} className="space-y-4">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Lecture Title"
                required
                className="w-full bg-[#242424] border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Lecture Description"
                required
                className="w-full bg-[#242424] border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              {/* DURATION INPUT */}

              <input
                type="number"
                min="1"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Duration (in minutes)"
                required
                className="w-full bg-[#242424] border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                type="file"
                accept="video/*"
                onChange={changeVideoHandler}
                required
                className="w-full text-sm text-gray-400 file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-orange-500/10 file:text-orange-400 hover:file:bg-orange-500/20"
              />

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={btnLoading}
                  className="flex-1 bg-gradient-to-r from-orange-600 to-orange-500 text-white py-3 rounded-xl font-bold hover:from-orange-500 hover:to-purple-600 transition-all disabled:opacity-50"
                >
                  {btnLoading ? "Please Wait..." : "Add Lecture"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowLecturePopup(false)}
                  className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MAIN */}

      {loading ? (
        <Loading />
      ) : (
        <div
          className="relative isolate min-h-screen overflow-hidden bg-[#080808] p-3 sm:p-5 md:p-8 text-white"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 15% 10%, rgba(255, 90, 31, 0.16), transparent 35%),
              radial-gradient(ellipse at 85% 30%, rgba(125, 65, 255, 0.16), transparent 35%),
              radial-gradient(ellipse at 50% 100%, rgba(255, 90, 31, 0.10), transparent 40%),
              linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)
            `,
            backgroundSize: "auto, auto, auto, 55px 55px, 55px 55px",
          }}
        >
          <div className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

          <div className="pointer-events-none absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

          <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-orange-500/10 blur-[120px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-7 items-start mt-20">
            {/* VIDEO */}

            <div className="lg:col-span-2 bg-[#111111]/90 backdrop-blur-xl rounded-md border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.5)] overflow-hidden lg:sticky lg:top-6">
              {lecLoading ? (
                <Loading />
              ) : lecture?.video ? (
                <>
                  <div className="w-full bg-black aspect-video flex items-center justify-center relative">
                    <video
                      key={lecture._id}
                      src={lecture.video?.url || `${server}/${lecture.video}`}
                      controls
                      autoPlay
                      controlsList="nodownload noremoteplayback"
                      disablePictureInPicture
                      disableRemotePlayback
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="p-5 sm:p-7 bg-gradient-to-br from-[#151515] to-[#0b0b0b]">
                    <h3 className="font-bold text-lg sm:text-2xl text-white tracking-tight">
                      {lecture.title}
                    </h3>

                    <p className="text-sm sm:text-base text-gray-400 mt-3 leading-relaxed">
                      {lecture.description}
                    </p>
                  </div>
                </>
              ) : (
                <div className="p-8 sm:p-12 text-center">
                  <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <Play className="h-7 w-7 text-orange-400" />
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    Ready to Learn?
                  </h3>

                  <p className="text-gray-500 mt-2 text-sm">
                    Select a lecture from the course curriculum to start
                    learning.
                  </p>
                </div>
              )}
            </div>

            {/* RIGHT SIDE */}

            <div className="bg-[#101010]/90 backdrop-blur-xl p-3 sm:p-5 rounded-2xl border border-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.4)] lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-orange-500">
              {/* COURSE TITLE + OVERALL PROGRESS */}

              <div className="bg-gradient-to-br from-[#211710] via-[#151515] to-[#101010] rounded-2xl p-4 sm:p-5 mb-5 border border-orange-500/20 shadow-[0_8px_35px_rgba(255,90,31,0.08)]">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />

                  <span className="text-orange-400 text-xs font-bold uppercase tracking-[2px]">
                    Course Curriculum
                  </span>
                </div>

                <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white leading-snug">
                  {course?.title}
                </h1>

                <div className="flex justify-between items-center mt-5 text-xs sm:text-sm">
                  <span className="text-gray-400 font-medium">
                    Your Progress
                  </span>

                  <span className="text-gray-300 font-bold">
                    {totalCompleted} of {totalLessons} lessons
                  </span>
                </div>

                <div className="w-full h-2 bg-white/10 rounded-full mt-3 overflow-hidden">
                  <div
                    className="h-2 bg-gradient-to-r from-orange-500 via-orange-400 to-purple-500 rounded-full transition-all duration-500 ease-out shadow-[0_0_12px_rgba(255,100,40,0.5)]"
                    style={{
                      width: `${overallPercent}%`,
                    }}
                  />
                </div>

                <p className="text-center text-xs text-orange-400 mt-3 font-bold">
                  {overallPercent}% Complete
                </p>
              </div>

              {/* ADD CHAPTER BUTTON */}

              {user?.role === "admin" && (
                <button
                  onClick={() => setShowChapter(true)}
                  className="w-full mb-4 bg-gradient-to-r cursor-pointer from-orange-600 to-orange-500 hover:from-orange-500 hover:to-purple-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 shadow-[0_5px_25px_rgba(255,90,31,0.2)] hover:shadow-[0_5px_30px_rgba(255,90,31,0.35)] hover:-translate-y-0.5"
                >
                  + Add New Chapter
                </button>
              )}

              {/* CHAPTER LIST */}

              <div className="space-y-4">
                {chapters.length > 0 ? (
                  chapters.map((ch, chapterIndex) => {
                    const chapterLectures = getLecturesByChapter(ch._id);

                    const completedCount = chapterLectures.filter((lec) =>
                      completedLectures.includes(String(lec._id)),
                    ).length;

                    const total = chapterLectures.length;

                    const progress = total ? (completedCount / total) * 100 : 0;

                    const totalDuration = chapterLectures.reduce(
                      (sum, lec) => sum + (Number(lec.duration) || 0),
                      0,
                    );

                    const isOpen = openChapter === ch._id;

                    return (
                      <div
                        key={ch._id}
                        className="overflow-hidden rounded-xl border border-white/10 bg-[#171717]/90 shadow-lg transition-all duration-300 hover:border-orange-500/40 hover:shadow-[0_8px_30px_rgba(255,90,31,0.08)]"
                      >
                        {/* CHAPTER HEADER */}

                        <div className="w-full p-4 sm:p-5 text-left transition-all duration-300 hover:bg-white/[0.04]">
                          <div className="flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenChapter(isOpen ? null : ch._id)
                              }
                              className="flex items-center gap-3 min-w-0 flex-1 text-left"
                            >
                              <h3 className="text-white font-bold text-sm sm:text-base truncate">
                                {ch.title}
                              </h3>
                            </button>

                            <div className="flex items-center gap-2 shrink-0">
                              <span
                                className={`text-xs sm:text-sm font-semibold ${
                                  total > 0 && completedCount === total
                                    ? "text-green-400"
                                    : "text-gray-400"
                                }`}
                              >
                                {completedCount}/{total}
                              </span>

                              {user?.role === "admin" && (
                                <button
                                  type="button"
                                  title="Delete chapter"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteChapterHandler(ch._id);
                                  }}
                                  className="bg-red-500/10 text-red-400 border border-red-500/20 p-1.5 rounded-lg hover:bg-red-500 hover:text-white transition"
                                >
                                  <RiDeleteBin6Line className="h-5 cursor-pointer w-5" />
                                </button>
                              )}

                              {user?.role === "admin" && (
                                <button
                                  type="button"
                                  title="Add lecture"
                                  onClick={() => {
                                    setSelectedChapter(ch._id);
                                    setShowLecturePopup(true);
                                  }}
                                  className="bg-gradient-to-r cursor-pointer from-orange-600 to-orange-500 text-white p-1.5 rounded-lg hover:from-orange-500 hover:to-purple-500 transition shadow-lg"
                                >
                                  <CiCirclePlus className="h-5 cursor-pointer w-5" />
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() =>
                                  setOpenChapter(isOpen ? null : ch._id)
                                }
                                className="text-orange-400"
                              >
                                {isOpen ? (
                                  <ChevronUp className="h-5 w-5" />
                                ) : (
                                  <ChevronDown className="h-5 w-5" />
                                )}
                              </button>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setOpenChapter(isOpen ? null : ch._id)
                            }
                            className="w-full text-left"
                          >
                            <div className="flex items-center justify-between gap-3 mt-3">
                              <p className="text-xs text-gray-400">
                                {total > 0
                                  ? `${total} lessons • ${totalDuration} min`
                                  : "Coming Soon"}
                              </p>

                              <p className="text-xs font-semibold text-gray-400">
                                {Math.round(progress)}%
                              </p>
                            </div>

                            <div className="w-full h-1.5 mt-2 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-purple-500 transition-all duration-500"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </button>
                        </div>

                        {/* EXPANDED LECTURES */}

                        <div
                          className={`grid transition-all duration-300 ease-in-out ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="border-t border-white/10 bg-black/20 p-2 sm:p-3">
                              {chapterLectures.length > 0 ? (
                                chapterLectures.map((lec) => {
                                  const isCompleted =
                                    completedLectures.includes(String(lec._id));

                                  const isSelected =
                                    String(lecture?._id) === String(lec._id);

                                  return (
                                    <div
                                      key={lec._id}
                                      onClick={() => fetchLecture(lec._id)}
                                      className={`flex items-center justify-between gap-3 px-3 sm:px-4 py-3 sm:py-4 rounded-lg cursor-pointer transition-all duration-300 ${
                                        isSelected
                                          ? "bg-orange-500/15 border border-orange-500/30"
                                          : "border border-transparent hover:bg-white/[0.06] hover:border-white/10"
                                      }`}
                                    >
                                      <div className="flex items-center gap-3 min-w-0 flex-1">
                                        <button
                                          type="button"
                                          disabled={progressLoading}
                                          title={
                                            isCompleted
                                              ? "Mark as incomplete"
                                              : "Mark as completed"
                                          }
                                          onClick={(e) => {
                                            e.stopPropagation();

                                            if (isCompleted) {
                                              unmarkLectureComplete(lec._id);
                                            } else {
                                              markLectureComplete(lec._id);
                                            }
                                          }}
                                          className={`w-5 h-5 shrink-0 flex items-center justify-center rounded-md border transition-all duration-300 disabled:opacity-50 ${
                                            isCompleted
                                              ? "bg-green-500 text-white border-green-500"
                                              : "bg-transparent text-transparent border-white/30 hover:border-orange-400 hover:text-orange-400"
                                          }`}
                                        >
                                          <SquareCheck className="w-3.5 h-3.5 stroke-[3]" />
                                        </button>

                                        <Play
                                          className={`w-4 h-4 shrink-0 ${
                                            isSelected
                                              ? "text-orange-400 fill-orange-400"
                                              : "text-gray-400"
                                          }`}
                                        />

                                        <div className="min-w-0 flex-1">
                                          <p
                                            className={`text-xs sm:text-sm font-medium truncate ${
                                              isSelected
                                                ? "text-orange-400"
                                                : "text-gray-200"
                                            }`}
                                          >
                                            {lec.title}
                                          </p>

                                          <p className="text-[11px] sm:text-xs text-gray-500 mt-1">
                                            {Number(lec.duration) > 0
                                              ? `${lec.duration} min`
                                              : "Duration unavailable"}
                                          </p>
                                        </div>
                                      </div>

                                      {user?.role === "admin" && (
                                        <button
                                          type="button"
                                          title="Delete lecture"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            deleteHandler(lec._id);
                                          }}
                                          className="shrink-0 text-red-400 hover:text-red-300 p-1 transition"
                                        >
                                          <RiDeleteBin6Line className="w-4 h-4" />
                                        </button>
                                      )}
                                    </div>
                                  );
                                })
                              ) : (
                                <p className="text-gray-500 text-xs sm:text-sm p-5 text-center">
                                  Lectures will be uploaded soon.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="rounded-xl border border-white/10 bg-[#171717]/90 p-6 text-center">
                    <p className="text-gray-400 text-sm">No chapters found.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Lecture;
