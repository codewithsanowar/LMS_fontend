import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { server } from "../main";

export const CourseContext = createContext();

export const CourseContextProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [course, setCourse] = useState([]);
  const [mycourse, setMyCourse] = useState([]);

  async function fetchCourses() {
    try {
      const { data } = await axios.get(`${server}/api/course/all`);

      setCourses(data.courses);
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchCourse(id) {
    try {
      const { data } = await axios.get(`${server}/api/course/${id}`);
      setCourse(data.course);
    } catch (error) {
      console.log(error);
    }
  }


async function fetchMyCourse() {
  const token = localStorage.getItem("token");

  // If user is not logged in
  if (!token) {
    setMyCourse([]);
    return;
  }

  try {
    const { data } = await axios.get(
      `${server}/api/mycourse`,
      {
        headers: {
          token: token,
        },
      }
    );

    setMyCourse(data.courses || []);

  } catch (error) {
    console.log(
      "Fetch MyCourse Error:",
      error.response?.data || error
    );

    setMyCourse([]);
  }
}


  useEffect(() => {
    fetchCourses();
    fetchMyCourse();
  }, []);
  return (
    <CourseContext.Provider
      value={{
        courses,
        fetchCourses,
        fetchCourse,
        course,
        mycourse,
        fetchMyCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const CourseData = () => useContext(CourseContext);
