
import axios from "axios";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { server } from "../config";

export const CourseContext = createContext(null);

export const CourseContextProvider = ({ children }) => {
  // States
  const [courses, setCourses] = useState([]);
  const [course, setCourse] = useState(null);
  const [mycourse, setMyCourse] = useState([]);

  // Loading states
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [courseLoading, setCourseLoading] = useState(false);
  const [myCourseLoading, setMyCourseLoading] = useState(true);

  // Error states
  const [coursesError, setCoursesError] = useState(null);
  const [courseError, setCourseError] = useState(null);
  const [myCourseError, setMyCourseError] = useState(null);

  // Error handler
  const getErrorMessage = (error) => {
    return (
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Something went wrong. Please try again."
    );
  };

  // Fetch all courses
  const fetchCourses = useCallback(async (options = {}) => {
    const { signal } = options;

    setCoursesLoading(true);
    setCoursesError(null);

    try {
      const { data } = await axios.get(`${server}/api/course/all`, {
        signal,
        timeout: 15000,
      });

      const courseList = Array.isArray(data?.courses)
        ? data.courses
        : [];

      setCourses(courseList);

      return {
        success: true,
        courses: courseList,
      };
    } catch (error) {
      if (
        axios.isCancel(error) ||
        error.code === "ERR_CANCELED"
      ) {
        return { success: false, cancelled: true };
      }

      const message = getErrorMessage(error);

      setCoursesError(message);
      console.error("Fetch Courses Error:", error);

      return {
        success: false,
        error: message,
      };
    } finally {
      if (!signal?.aborted) {
        setCoursesLoading(false);
      }
    }
  }, []);

  // Fetch single course
  const fetchCourse = useCallback(async (id, options = {}) => {
    const { signal } = options;

    if (!id) {
      const message = "Course ID is required.";

      setCourseError(message);

      return {
        success: false,
        error: message,
      };
    }

    setCourseLoading(true);
    setCourseError(null);

    try {
      const { data } = await axios.get(
        `${server}/api/course/${encodeURIComponent(id)}`,
        {
          signal,
          timeout: 15000,
        }
      );

      if (!data?.course) {
        throw new Error("Course not found.");
      }

      setCourse(data.course);

      return {
        success: true,
        course: data.course,
      };
    } catch (error) {
      if (
        axios.isCancel(error) ||
        error.code === "ERR_CANCELED"
      ) {
        return { success: false, cancelled: true };
      }

      const message = getErrorMessage(error);

      setCourseError(message);
      console.error("Fetch Single Course Error:", error);

      return {
        success: false,
        error: message,
      };
    } finally {
      if (!signal?.aborted) {
        setCourseLoading(false);
      }
    }
  }, []);

  // Fetch enrolled courses
  const fetchMyCourse = useCallback(async (options = {}) => {
    const { signal } = options;
    const token = localStorage.getItem("token");

    if (!token) {
      setMyCourse([]);
      setMyCourseError(null);
      setMyCourseLoading(false);

      return {
        success: true,
        courses: [],
      };
    }

    setMyCourseLoading(true);
    setMyCourseError(null);

    try {
      const { data } = await axios.get(`${server}/api/mycourse`, {
        headers: { token },
        signal,
        timeout: 15000,
      });

      const enrolledCourses = Array.isArray(data?.courses)
        ? data.courses
        : [];

      setMyCourse(enrolledCourses);

      return {
        success: true,
        courses: enrolledCourses,
      };
    } catch (error) {
      if (
        axios.isCancel(error) ||
        error.code === "ERR_CANCELED"
      ) {
        return { success: false, cancelled: true };
      }

      const message = getErrorMessage(error);

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        setMyCourse([]);
      }

      setMyCourseError(message);

      console.error(
        "Fetch MyCourse Error:",
        error.response?.data || error
      );

      return {
        success: false,
        error: message,
      };
    } finally {
      if (!signal?.aborted) {
        setMyCourseLoading(false);
      }
    }
  }, []);

  // Initial data fetch
  useEffect(() => {
    const controller = new AbortController();

    fetchCourses({ signal: controller.signal });
    fetchMyCourse({ signal: controller.signal });

    return () => {
      controller.abort();
    };
  }, [fetchCourses, fetchMyCourse]);

  // Context value
  const contextValue = {
    // Data
    courses,
    course,
    mycourse,

    // Functions
    fetchCourses,
    fetchCourse,
    fetchMyCourse,

    // Loading
    coursesLoading,
    courseLoading,
    myCourseLoading,

    // Errors
    coursesError,
    courseError,
    myCourseError,
  };

  return (
    <CourseContext.Provider value={contextValue}>
      {children}
    </CourseContext.Provider>
  );
};



// Custom hook
export const CourseData = () => {
  const context = useContext(CourseContext);

  if (!context) {
    throw new Error(
      "CourseData must be used inside CourseContextProvider."
    );
  }

  return context;
};
