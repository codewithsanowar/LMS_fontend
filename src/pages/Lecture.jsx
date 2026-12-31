
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Loading from "../components/Loading";
import toast from "react-hot-toast";

import {
  Play,
  SquareCheck,
  ChevronDown,
  ChevronUp,
  Award,
  LockKeyhole,
  CheckCircle2,
} from "lucide-react";

import { CiCirclePlus } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";

import usePageTitle from "../hooks/usePageTitle";
import { server } from "../config";

// ================= HELPERS =================

const getId = (value) => {
  if (!value) return "";

  if (typeof value === "object") {
    return String(value._id || value.id || "");
  }

  return String(value);
};

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.message ||
  fallback;

// ================= LECTURE COMPONENT =================

const Lecture = ({ user }) => {
  const { id: courseId } = useParams();
  const navigate = useNavigate();

  usePageTitle("Lecture");

  // ================= STATES =================

  const [lectures, setLectures] = useState([]);
  const [lecture, setLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lecLoading, setLecLoading] = useState(false);
  const [course, setCourse] = useState(null);

  const [chapters, setChapters] = useState([]);
  const [showChapter, setShowChapter] = useState(false);
  const [chapterTitle, setChapterTitle] = useState("");
  const [chapterSubmitting, setChapterSubmitting] = useState(false);

  const [showLecturePopup, setShowLecturePopup] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [openChapter, setOpenChapter] = useState(null);

  const [completedLectures, setCompletedLectures] = useState([]);
  const [progressLoading, setProgressLoading] = useState(false);
  const [progressLectureId, setProgressLectureId] = useState(null);

  // ================= CERTIFICATE STATES =================

  const [certificateLoading, setCertificateLoading] = useState(false);
  const [checkingCertificate, setCheckingCertificate] = useState(false);
  const [showCertificatePopup, setShowCertificatePopup] = useState(false);
  const [certificateName, setCertificateName] = useState("");

  // ================= LECTURE FORM STATES =================

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [video, setVideo] = useState(null);
  const [btnLoading, setBtnLoading] = useState(false);

  // ================= DELETE STATES =================

  const [deletingChapterId, setDeletingChapterId] = useState(null);
  const [deletingLectureId, setDeletingLectureId] = useState(null);

  const [pageError, setPageError] = useState("");

  // ================= AUTH =================

  const token = localStorage.getItem("token");
  const isAdmin = user?.role === "admin";

  const isSubscribed = useMemo(() => {
    if (isAdmin) return true;

    return (
      user?.subscription?.some(
        (item) => getId(item) === String(courseId)
      ) || false
    );
  }, [user, courseId, isAdmin]);

  const authHeaders = useMemo(
    () => ({
      headers: {
        token: token || "",
      },
    }),
    [token]
  );

  // ================= FETCH LECTURES =================

  const fetchLectures = useCallback(
    async (signal) => {
      const { data } = await axios.get(
        `${server}/api/lectutes/${courseId}`,
        {
          ...authHeaders,
          signal,
          timeout: 20000,
        }
      );

      const lectureData = Array.isArray(data?.lectures)
        ? data.lectures
        : [];

      setLectures(lectureData);

      return lectureData;
    },
    [courseId, authHeaders]
  );

  // ================= FETCH CHAPTERS =================

  const fetchChapters = useCallback(
    async (signal) => {
      const { data } = await axios.get(
        `${server}/api/chapters/${courseId}`,
        {
          ...authHeaders,
          signal,
          timeout: 20000,
        }
      );

      const chapterData = Array.isArray(data?.chapters)
        ? data.chapters
        : [];

      setChapters(chapterData);

      return chapterData;
    },
    [courseId, authHeaders]
  );

  // ================= FETCH PROGRESS =================

  const fetchProgress = useCallback(
    async (signal) => {
      const { data } = await axios.get(
        `${server}/api/progress/${courseId}`,
        {
          ...authHeaders,
          signal,
          timeout: 20000,
        }
      );

      const completed = Array.isArray(data?.completedLectures)
        ? data.completedLectures.map(getId).filter(Boolean)
        : [];

      setCompletedLectures(completed);

      return completed;
    },
    [courseId, authHeaders]
  );

  // ================= FETCH COURSE =================

  const fetchCourseData = useCallback(
    async (signal) => {
      const { data } = await axios.get(
        `${server}/api/course/${courseId}`,
        {
          signal,
          timeout: 20000,
        }
      );

      const courseData = data?.course || null;

      setCourse(courseData);

      return courseData;
    },
    [courseId]
  );

  // ================= FETCH SINGLE LECTURE =================

  const fetchLecture = async (id) => {
    if (!id || lecLoading) return;

    setLecLoading(true);

    try {
      const { data } = await axios.get(
        `${server}/api/lecture/${id}`,
        {
          ...authHeaders,
          timeout: 20000,
        }
      );

      setLecture(data?.lecture || null);

      if (!data?.lecture) {
        toast.error("Lecture not found");
      }
    } catch (error) {
      console.error(
        "Fetch Single Lecture Error:",
        error.response?.data || error
      );

      toast.error(
        getErrorMessage(error, "Failed to load lecture")
      );
    } finally {
      setLecLoading(false);
    }
  };

  // ================= INITIAL DATA =================

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const loadPageData = async () => {
      setLoading(true);
      setPageError("");

      setLecture(null);
      setCourse(null);
      setLectures([]);
      setChapters([]);
      setCompletedLectures([]);
      setOpenChapter(null);

      try {
        const results = await Promise.allSettled([
          fetchLectures(controller.signal),
          fetchChapters(controller.signal),
          fetchProgress(controller.signal),
          fetchCourseData(controller.signal),
        ]);

        if (!active) return;

        results.forEach((result) => {
          if (
            result.status === "rejected" &&
            !axios.isCancel(result.reason)
          ) {
            console.error(
              "Course page request failed:",
              result.reason?.response?.data || result.reason
            );
          }
        });

        if (results[3]?.status === "rejected") {
          setPageError(
            getErrorMessage(
              results[3].reason,
              "Unable to load course information."
            )
          );
        }

        if (results[0]?.status === "rejected") {
          setLectures([]);
        }

        if (results[1]?.status === "rejected") {
          setChapters([]);
        }

        if (results[2]?.status === "rejected") {
          setCompletedLectures([]);
        }
      } catch (error) {
        if (!axios.isCancel(error) && active) {
          console.error("Course page error:", error);
          setPageError("Unable to load course information.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadPageData();

    return () => {
      active = false;
      controller.abort();
    };
  }, [
    courseId,
    fetchLectures,
    fetchChapters,
    fetchProgress,
    fetchCourseData,
  ]);

  // ================= SUBSCRIPTION CHECK =================

  useEffect(() => {
    if (!user || loading) return;

    if (!isAdmin && !isSubscribed) {
      toast.error(
        "Please enroll in this course to access lectures."
      );

      navigate("/", { replace: true });
    }
  }, [
    user,
    loading,
    isAdmin,
    isSubscribed,
    navigate,
  ]);

  // ================= GROUP LECTURES =================

  const getLecturesByChapter = useCallback(
    (chapterId) =>
      lectures.filter((lec) => {
        const lectureChapterId = getId(
          lec.chapter || lec.chapterId
        );

        return lectureChapterId === String(chapterId);
      }),
    [lectures]
  );

  // ================= COURSE PROGRESS =================

  const totalLessons = lectures.length;

  const totalCompleted = completedLectures.filter((id) =>
    lectures.some(
      (lec) => String(lec._id) === String(id)
    )
  ).length;

  const overallPercent = totalLessons
    ? Math.round((totalCompleted / totalLessons) * 100)
    : 0;

  // ================= CERTIFICATE UNLOCK =================

  const isCertificateUnlocked =
    !isAdmin &&
    isSubscribed &&
    totalLessons > 0 &&
    totalCompleted === totalLessons;

  // ================= CERTIFICATE DOWNLOAD HELPER =================

  const downloadCertificateFile = (blob) => {
    if (!(blob instanceof Blob) || blob.size === 0) {
      throw new Error("Certificate PDF is empty or invalid.");
    }

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    const fileName = (course?.title || "Course")
      .replace(/[^a-z0-9]/gi, "-")
      .replace(/-+/g, "-");

    link.href = url;
    link.download = `${fileName}-Certificate.pdf`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => {
      window.URL.revokeObjectURL(url);
    }, 60000);
  };

  // ================= CERTIFICATE ERROR HELPER =================

  const getCertificateError = async (error) => {
    const responseData = error?.response?.data;

    if (responseData instanceof Blob) {
      try {
        const text = await responseData.text();
        const parsed = JSON.parse(text);

        return parsed.message || "Certificate request failed.";
      } catch {
        return "Certificate request failed. Please try again.";
      }
    }

    return (
      responseData?.message ||
      error?.message ||
      "Unable to process certificate."
    );
  };

  // ================= OPEN CERTIFICATE POPUP =================

  const openCertificatePopup = async () => {
    if (!isCertificateUnlocked) {
      toast.error("Complete all lectures first.");
      return;
    }

    if (checkingCertificate || certificateLoading) return;

    setCheckingCertificate(true);

    try {
      const response = await axios.get(
        `${server}/api/certificate/${courseId}`,
        {
          ...authHeaders,
          responseType: "blob",
          timeout: 30000,
        }
      );

      const contentType = response.headers["content-type"] || "";

      if (!contentType.toLowerCase().includes("application/pdf")) {
        throw new Error("The server did not return a valid PDF.");
      }

      downloadCertificateFile(response.data);

      toast.success("Certificate downloaded successfully!");
    } catch (error) {
      console.error("Certificate Check Error:", {
        status: error.response?.status,
        url: error.config?.url,
        response: error.response?.data,
        error,
      });

      if (error.response?.status === 404) {
        setCertificateName("");
        setShowCertificatePopup(true);
      } else {
        toast.error(await getCertificateError(error));
      }
    } finally {
      setCheckingCertificate(false);
    }
  };

  // ================= GENERATE CERTIFICATE =================

  const downloadCertificate = async (e) => {
    e.preventDefault();

    if (!isCertificateUnlocked || certificateLoading) return;

    const studentName = certificateName.trim();

    if (studentName.length < 2 || studentName.length > 60) {
      toast.error("Please enter a name between 2 and 60 characters.");
      return;
    }

    setCertificateLoading(true);

    try {
      const response = await axios.post(
        `${server}/api/certificate/${courseId}`,
        { studentName },
        {
          ...authHeaders,
          responseType: "blob",
          timeout: 60000,
        }
      );

      const contentType = response.headers["content-type"] || "";

      if (!contentType.toLowerCase().includes("application/pdf")) {
        throw new Error(
          "The server did not return a valid certificate PDF."
        );
      }

      downloadCertificateFile(response.data);

      setShowCertificatePopup(false);
      setCertificateName("");

      toast.success("Certificate generated successfully!");
    } catch (error) {
      console.error("Certificate Generation Error:", {
        status: error.response?.status,
        url: error.config?.url,
        response: error.response?.data,
        error,
      });

      toast.error(await getCertificateError(error));
    } finally {
      setCertificateLoading(false);
    }
  };

  // ================= DELETE CHAPTER =================

  const deleteChapterHandler = async (id) => {
    if (!isAdmin || deletingChapterId) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this chapter? Its associated content may also be deleted."
    );

    if (!confirmed) return;

    setDeletingChapterId(id);

    try {
      const { data } = await axios.delete(
        `${server}/api/chapter/${id}`,
        {
          ...authHeaders,
          timeout: 20000,
        }
      );

      toast.success(
        data?.message || "Chapter deleted successfully"
      );

      if (String(openChapter) === String(id)) {
        setOpenChapter(null);
      }

      if (
        lecture &&
        getId(lecture.chapter || lecture.chapterId) === String(id)
      ) {
        setLecture(null);
      }

      await Promise.allSettled([
        fetchChapters(),
        fetchLectures(),
        fetchProgress(),
      ]);
    } catch (error) {
      console.error(
        "Delete Chapter Error:",
        error.response?.data || error
      );

      toast.error(
        getErrorMessage(error, "Failed to delete chapter")
      );
    } finally {
      setDeletingChapterId(null);
    }
  };

  // ================= MARK COMPLETE =================

  const markLectureComplete = async (lectureId) => {
    const id = String(lectureId);

    if (
      !id ||
      progressLoading ||
      completedLectures.includes(id)
    ) {
      return;
    }

    const previousCompleted = completedLectures;

    setCompletedLectures((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );

    setProgressLoading(true);
    setProgressLectureId(id);

    try {
      const { data } = await axios.post(
        `${server}/api/progress/${courseId}`,
        { lectureId: id },
        {
          ...authHeaders,
          timeout: 20000,
        }
      );

      if (Array.isArray(data?.completedLectures)) {
        setCompletedLectures(
          data.completedLectures.map(getId).filter(Boolean)
        );
      }

      toast.success("Lecture completed!");
    } catch (error) {
      console.error(
        "Mark Complete Error:",
        error.response?.data || error
      );

      setCompletedLectures(previousCompleted);

      toast.error(
        getErrorMessage(error, "Failed to save progress")
      );
    } finally {
      setProgressLoading(false);
      setProgressLectureId(null);
    }
  };

  // ================= UNMARK COMPLETE =================

  const unmarkLectureComplete = async (lectureId) => {
    const id = String(lectureId);

    if (
      !id ||
      progressLoading ||
      !completedLectures.includes(id)
    ) {
      return;
    }

    const previousCompleted = completedLectures;

    setCompletedLectures((prev) =>
      prev.filter((item) => item !== id)
    );

    setProgressLoading(true);
    setProgressLectureId(id);

    try {
      const { data } = await axios.delete(
        `${server}/api/progress/${courseId}`,
        {
          data: { lectureId: id },
          ...authHeaders,
          timeout: 20000,
        }
      );

      if (Array.isArray(data?.completedLectures)) {
        setCompletedLectures(
          data.completedLectures.map(getId).filter(Boolean)
        );
      }

      toast.success("Lecture completion removed");
    } catch (error) {
      console.error(
        "Unmark Complete Error:",
        error.response?.data || error
      );

      setCompletedLectures(previousCompleted);

      toast.error(
        getErrorMessage(error, "Failed to update progress")
      );
    } finally {
      setProgressLoading(false);
      setProgressLectureId(null);
    }
  };

  // ================= ADD CHAPTER =================

  const addChapterHandler = async (e) => {
    e.preventDefault();

    if (!isAdmin || chapterSubmitting) return;

    const trimmedTitle = chapterTitle.trim();

    if (!trimmedTitle) {
      toast.error("Please enter a chapter title");
      return;
    }

    setChapterSubmitting(true);

    try {
      const { data } = await axios.post(
        `${server}/api/course/${courseId}`,
        { title: trimmedTitle },
        {
          ...authHeaders,
          timeout: 20000,
        }
      );

      toast.success(
        data?.message || "Chapter added successfully"
      );

      setShowChapter(false);
      setChapterTitle("");

      await fetchChapters();
    } catch (error) {
      console.error(
        "Add Chapter Error:",
        error.response?.data || error
      );

      toast.error(
        getErrorMessage(error, "Failed to add chapter")
      );
    } finally {
      setChapterSubmitting(false);
    }
  };

  // ================= VIDEO FILE =================

  const changeVideoHandler = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      setVideo(null);
      return;
    }

    if (!file.type.startsWith("video/")) {
      toast.error("Please select a valid video file");

      e.target.value = "";
      setVideo(null);

      return;
    }

    const maxSize = 500 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error("Video size must be 500 MB or less");

      e.target.value = "";
      setVideo(null);

      return;
    }

    setVideo(file);
  };

  // ================= ADD LECTURE =================

  const submitHandles = async (e) => {
    e.preventDefault();

    if (!isAdmin || btnLoading) return;

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    const numericDuration = Number(duration);

    if (
      !trimmedTitle ||
      !trimmedDescription ||
      !duration ||
      !video
    ) {
      toast.error("Please fill all fields and select a video");
      return;
    }

    if (
      !Number.isFinite(numericDuration) ||
      numericDuration <= 0
    ) {
      toast.error("Please enter a valid lecture duration");
      return;
    }

    if (!selectedChapter) {
      toast.error("Please select a chapter");
      return;
    }

    setBtnLoading(true);

    const formData = new FormData();

    formData.append("title", trimmedTitle);
    formData.append("description", trimmedDescription);
    formData.append("duration", String(numericDuration));
    formData.append("video", video);

    try {
      const { data } = await axios.post(
        `${server}/api/course/${selectedChapter}/lecture`,
        formData,
        {
          ...authHeaders,
          timeout: 120000,
        }
      );

      toast.success(
        data?.message || "Lecture added successfully"
      );

      setShowLecturePopup(false);
      setTitle("");
      setDescription("");
      setDuration("");
      setVideo(null);
      setSelectedChapter(null);

      await Promise.allSettled([
        fetchLectures(),
        fetchChapters(),
        fetchProgress(),
      ]);
    } catch (error) {
      console.error(
        "Add Lecture Error:",
        error.response?.data || error
      );

      toast.error(
        getErrorMessage(error, "Failed to add lecture")
      );
    } finally {
      setBtnLoading(false);
    }
  };

  // ================= DELETE LECTURE =================

  const deleteHandler = async (id) => {
    if (!isAdmin || deletingLectureId) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this lecture?"
    );

    if (!confirmed) return;

    setDeletingLectureId(id);

    try {
      const { data } = await axios.delete(
        `${server}/api/lecture/${id}`,
        {
          ...authHeaders,
          timeout: 20000,
        }
      );

      toast.success(
        data?.message || "Lecture deleted successfully"
      );

      if (String(lecture?._id) === String(id)) {
        setLecture(null);
      }

      setCompletedLectures((prev) =>
        prev.filter((item) => item !== String(id))
      );

      await Promise.allSettled([
        fetchLectures(),
        fetchProgress(),
      ]);
    } catch (error) {
      console.error(
        "Delete Lecture Error:",
        error.response?.data || error
      );

      toast.error(
        getErrorMessage(error, "Failed to delete lecture")
      );
    } finally {
      setDeletingLectureId(null);
    }
  };

  // ================= POPUP ESCAPE HANDLING =================

  useEffect(() => {
    const isPopupOpen =
      showChapter ||
      showLecturePopup ||
      showCertificatePopup;

    if (!isPopupOpen) return;

    const handleEscape = (event) => {
      if (
        event.key === "Escape" &&
        !btnLoading &&
        !chapterSubmitting &&
        !certificateLoading &&
        !checkingCertificate
      ) {
        setShowChapter(false);
        setShowLecturePopup(false);
        setShowCertificatePopup(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [
    showChapter,
    showLecturePopup,
    showCertificatePopup,
    btnLoading,
    chapterSubmitting,
    certificateLoading,
    checkingCertificate,
  ]);

  // ================= RESET FORMS =================

  const closeLecturePopup = () => {
    if (btnLoading) return;

    setShowLecturePopup(false);
    setTitle("");
    setDescription("");
    setDuration("");
    setVideo(null);
    setSelectedChapter(null);
  };

  const closeChapterPopup = () => {
    if (chapterSubmitting) return;

    setShowChapter(false);
    setChapterTitle("");
  };

  // ================= AUTH / LOADING =================

  if (loading) {
    return <Loading />;
  }

  if (user && !isAdmin && !isSubscribed) {
    return null;
  }

  if (pageError && !course) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4 text-center text-white">
        <div className="max-w-md">
          <div className="text-orange-400 text-5xl mb-4">
            !
          </div>

          <h2 className="text-2xl font-bold">
            Unable to load course
          </h2>

          <p className="text-gray-400 mt-3">
            {pageError}
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4 text-center text-white">
        <div>
          <h2 className="text-2xl font-bold">
            Course not found
          </h2>

          <p className="text-gray-400 mt-2">
            This course may have been removed or is unavailable.
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // ================= UI =================

  return (
    <>
      {/* ================= ADD CHAPTER POPUP ================= */}

      {showChapter && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeChapterPopup();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-chapter-title"
            className="bg-[#171717] border border-white/10 w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-orange-500/10"
          >
            <h2
              id="add-chapter-title"
              className="font-bold mb-5 text-xl text-white"
            >
              Add Chapter
            </h2>

            <form
              onSubmit={addChapterHandler}
              className="space-y-4"
            >
              <input
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                placeholder="Chapter Title"
                maxLength={150}
                required
                autoFocus
                className="w-full bg-[#242424] border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={chapterSubmitting}
                  className="flex-1 cursor-pointer bg-gradient-to-r from-orange-600 to-orange-500 text-white py-3 rounded-xl font-bold hover:from-orange-500 hover:to-purple-600 transition-all duration-300 disabled:opacity-50"
                >
                  {chapterSubmitting ? "Adding..." : "Add Chapter"}
                </button>

                <button
                  type="button"
                  disabled={chapterSubmitting}
                  onClick={closeChapterPopup}
                  className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= ADD LECTURE POPUP ================= */}

      {showLecturePopup && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeLecturePopup();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-lecture-title"
            className="bg-[#171717] border border-white/10 w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-orange-500/10 max-h-[90vh] overflow-y-auto"
          >
            <h2
              id="add-lecture-title"
              className="font-bold mb-5 text-xl text-white"
            >
              Add Lecture
            </h2>

            <form
              onSubmit={submitHandles}
              className="space-y-4"
            >
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Lecture Title"
                maxLength={200}
                required
                className="w-full bg-[#242424] border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Lecture Description"
                maxLength={3000}
                rows={4}
                required
                className="w-full resize-y bg-[#242424] border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                type="number"
                min="1"
                max="10000"
                step="1"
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

              {video && (
                <p className="text-xs text-gray-400 break-all">
                  Selected: {video.name}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={btnLoading}
                  className="flex-1 bg-gradient-to-r from-orange-600 to-orange-500 text-white py-3 rounded-xl font-bold hover:from-orange-500 hover:to-purple-600 transition-all disabled:opacity-50"
                >
                  {btnLoading ? "Uploading..." : "Add Lecture"}
                </button>

                <button
                  type="button"
                  disabled={btnLoading}
                  onClick={closeLecturePopup}
                  className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= CERTIFICATE NAME POPUP ================= */}

      {showCertificatePopup && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !certificateLoading
            ) {
              setShowCertificatePopup(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-popup-title"
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#141414] p-6 sm:p-8 shadow-2xl shadow-purple-500/10"
          >
            <div className="absolute -top-24 -right-20 h-52 w-52 rounded-full bg-purple-500/15 blur-[90px] pointer-events-none" />

            <div className="relative">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10">
                <Award className="h-8 w-8 text-purple-400" />
              </div>

              <h2
                id="certificate-popup-title"
                className="text-center text-2xl font-extrabold text-white"
              >
                Your Certificate Awaits!
              </h2>

              <p className="mt-2 text-center text-sm leading-relaxed text-gray-400">
                Congratulations on completing your course.
                Enter your name below to personalize your certificate.
              </p>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400">
                  Completed Course
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  {course?.title}
                </p>
              </div>

              <form
                onSubmit={downloadCertificate}
                className="mt-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="certificate-name"
                    className="mb-2 block text-sm font-semibold text-gray-200"
                  >
                    Your Full Name
                  </label>

                  <input
                    id="certificate-name"
                    type="text"
                    value={certificateName}
                    onChange={(e) =>
                      setCertificateName(e.target.value)
                    }
                    placeholder="Enter your full name"
                    maxLength={60}
                    minLength={2}
                    required
                    autoFocus
                    disabled={certificateLoading}
                    className="w-full rounded-xl border border-white/10 bg-[#202020] px-4 py-3.5 text-white placeholder-gray-500 outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 disabled:opacity-50"
                  />

                  <p className="mt-2 text-xs text-gray-500">
                    This name will be printed on your certificate.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={
                    certificateLoading ||
                    certificateName.trim().length < 2
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 py-3.5 font-bold text-white shadow-lg shadow-purple-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {certificateLoading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Generating Certificate...
                    </>
                  ) : (
                    <>
                      <Award className="h-5 w-5" />
                      Generate Certificate
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={certificateLoading}
                  onClick={() => {
                    setShowCertificatePopup(false);
                    setCertificateName("");
                  }}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 font-semibold text-gray-400 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
                >
                  Cancel
                </button>
              </form>

              <p className="mt-5 text-center text-[11px] text-gray-600">
                <LockKeyhole className="mr-1 inline h-3 w-3" />
                Your certificate is generated securely.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= MAIN ================= */}

      <div
        className="relative isolate min-h-screen overflow-hidden bg-[#080808] p-3 sm:p-5 md:p-4 text-white"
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

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-3 items-start mt-20">

          {/* ================= VIDEO ================= */}

          <div className="lg:col-span-2 bg-[#111111]/90 backdrop-blur-xl rounded-md border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.5)] overflow-hidden lg:sticky lg:top-6">
            {lecLoading ? (
              <Loading />
            ) : lecture?.video ? (
              <>
                <div className="w-full bg-black aspect-video flex items-center justify-center relative">
                  <video
                    key={lecture._id}
                    src={
                      lecture.video?.url ||
                      `${server}/${String(lecture.video).replace(/^\/+/, "")}`
                    }
                    controls
                    autoPlay
                    controlsList="nodownload noremoteplayback"
                    disablePictureInPicture
                    disableRemotePlayback
                    preload="metadata"
                    playsInline
                    className="w-full h-full object-contain"
                    onError={() =>
                      toast.error("Unable to play this video")
                    }
                  />
                </div>

                <div className="p-5 sm:p-7 bg-gradient-to-br from-[#151515] to-[#0b0b0b]">
                  <h3 className="font-bold text-lg sm:text-2xl text-white tracking-tight">
                    {lecture.title}
                  </h3>

                  <p className="text-sm sm:text-base text-gray-400 mt-3 leading-relaxed whitespace-pre-wrap">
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
                  Select a lecture from the course curriculum to start learning.
                </p>
              </div>
            )}
          </div>

          {/* ================= RIGHT SIDE ================= */}

          <div className="bg-[#101010]/90 backdrop-blur-xl p-3 sm:p-5 rounded-2xl border border-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.4)] lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-orange-500">

            {/* ================= COURSE TITLE + PROGRESS ================= */}

            <div className="bg-gradient-to-br from-[#211710] via-[#151515] to-[#101010] rounded-2xl p-4 sm:p-5 mb-5 border border-orange-500/20 shadow-[0_8px_35px_rgba(255,90,31,0.08)]">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />

                <span className="text-orange-400 text-xs font-bold uppercase tracking-[2px]">
                  Course Curriculum
                </span>
              </div>

              <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white leading-snug">
                {course.title}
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

            {/* ================= COURSE CERTIFICATE ================= */}

            {!isAdmin && (
              <div className="relative overflow-hidden mb-5 rounded-2xl border border-white/10 bg-[#11111b]/90 backdrop-blur-xl p-4 sm:p-5 shadow-[0_10px_35px_rgba(0,0,0,0.25)]">
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-purple-500/10 blur-[60px] rounded-full pointer-events-none" />

                <div className="relative flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-purple-400" />
                  </div>

                  <h3 className="text-white font-bold text-base">
                    Course Certificate
                  </h3>

                  {isCertificateUnlocked && (
                    <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      UNLOCKED
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                  Download your certificate of completion for this course.
                </p>

                {isCertificateUnlocked ? (
                  <button
                    type="button"
                    onClick={openCertificatePopup}
                    disabled={
                      certificateLoading || checkingCertificate
                    }
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 px-4 py-3 text-white text-sm font-bold shadow-lg shadow-purple-500/20 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Award className="w-4 h-4" />
                    {checkingCertificate
                      ? "Checking Certificate..."
                      : "View Certificate"}
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-400 text-xs">
                      <LockKeyhole className="w-4 h-4 text-purple-400" />
                      Complete all lectures to unlock your certificate.
                    </div>

                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-500"
                        style={{
                          width: `${overallPercent}%`,
                        }}
                      />
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        Course completion
                      </span>

                      <span className="text-xs text-purple-400 font-bold">
                        {overallPercent}%
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3 text-gray-500 text-sm font-bold cursor-not-allowed"
                    >
                      <LockKeyhole className="w-4 h-4" />
                      Certificate Locked
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ================= ADD CHAPTER BUTTON ================= */}

            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowChapter(true)}
                className="w-full mb-4 bg-gradient-to-r cursor-pointer from-orange-600 to-orange-500 hover:from-orange-500 hover:to-purple-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 shadow-[0_5px_25px_rgba(255,90,31,0.2)] hover:shadow-[0_5px_30px_rgba(255,90,31,0.35)] hover:-translate-y-0.5"
              >
                + Add New Chapter
              </button>
            )}

            {/* ================= CHAPTER LIST ================= */}

            <div className="space-y-4">
              {chapters.length > 0 ? (
                chapters.map((ch) => {
                  const chapterLectures =
                    getLecturesByChapter(ch._id);

                  const completedCount =
                    chapterLectures.filter((lec) =>
                      completedLectures.includes(String(lec._id))
                    ).length;

                  const total = chapterLectures.length;

                  const progress = total
                    ? (completedCount / total) * 100
                    : 0;

                  const totalDuration =
                    chapterLectures.reduce(
                      (sum, lec) =>
                        sum + (Number(lec.duration) || 0),
                      0
                    );

                  const isOpen =
                    String(openChapter) === String(ch._id);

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
                            aria-expanded={isOpen}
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

                            {isAdmin && (
                              <button
                                type="button"
                                title="Delete chapter"
                                aria-label={`Delete chapter ${ch.title}`}
                                disabled={deletingChapterId === ch._id}
                                onClick={() =>
                                  deleteChapterHandler(ch._id)
                                }
                                className="bg-red-500/10 text-red-400 border border-red-500/20 p-1.5 rounded-lg hover:bg-red-500 hover:text-white transition disabled:opacity-50"
                              >
                                <RiDeleteBin6Line className="h-5 w-5" />
                              </button>
                            )}

                            {isAdmin && (
                              <button
                                type="button"
                                title="Add lecture"
                                aria-label={`Add lecture to ${ch.title}`}
                                onClick={() => {
                                  setSelectedChapter(ch._id);
                                  setShowLecturePopup(true);
                                }}
                                className="bg-gradient-to-r cursor-pointer from-orange-600 to-orange-500 text-white p-1.5 rounded-lg hover:from-orange-500 hover:to-purple-500 transition shadow-lg"
                              >
                                <CiCirclePlus className="h-5 w-5" />
                              </button>
                            )}

                            <button
                              type="button"
                              aria-label={
                                isOpen
                                  ? "Collapse chapter"
                                  : "Expand chapter"
                              }
                              aria-expanded={isOpen}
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
                              style={{
                                width: `${progress}%`,
                              }}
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
                                  completedLectures.includes(
                                    String(lec._id)
                                  );

                                const isSelected =
                                  String(lecture?._id) === String(lec._id);

                                const isUpdatingThisLecture =
                                  progressLoading &&
                                  progressLectureId === String(lec._id);

                                return (
                                  <div
                                    key={lec._id}
                                    className={`flex items-center justify-between gap-3 px-3 sm:px-4 py-3 sm:py-4 rounded-lg transition-all duration-300 ${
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
                                        aria-label={
                                          isCompleted
                                            ? "Mark lecture as incomplete"
                                            : "Mark lecture as completed"
                                        }
                                        onClick={() => {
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

                                      <button
                                        type="button"
                                        onClick={() =>
                                          fetchLecture(lec._id)
                                        }
                                        disabled={lecLoading}
                                        className="flex items-center gap-3 min-w-0 flex-1 text-left disabled:opacity-60"
                                      >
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
                                      </button>
                                    </div>

                                    {isUpdatingThisLecture && (
                                      <span className="text-xs text-orange-400">
                                        Saving...
                                      </span>
                                    )}

                                    {isAdmin && (
                                      <button
                                        type="button"
                                        title="Delete lecture"
                                        aria-label={`Delete lecture ${lec.title}`}
                                        disabled={
                                          deletingLectureId === lec._id
                                        }
                                        onClick={() =>
                                          deleteHandler(lec._id)
                                        }
                                        className="shrink-0 text-red-400 hover:text-red-300 p-1 transition disabled:opacity-50"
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
                  <p className="text-gray-400 text-sm">
                    No chapters found.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Lecture;
