
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Verify from "./pages/auth/Verify";
import Footer from "./components/Footer";
import { UserData } from "./context/UserContext";
import TopLoader from "./components/TopLoader";
import Loading from "./components/Loading";
import Courses from "./pages/Courses";
import CourseDescription from "./pages/CourseDescription";
import PaymentSuccess from "./pages/PaymentSuccess";
import MyCourse from "./pages/MyCourse";
import Lecture from "./pages/Lecture";
import AdminDashboard from "./admin/AdminDashboard";
import AdminCourses from "./admin/AdminCourses";
import AdminUsers from "./admin/AdminUsers";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import About from "./pages/About";
import Subscriptions from "./admin/Subscriptions";

const App = () => {
  const { isAuth, user, loading } = UserData();

  return (
    <BrowserRouter>
      {loading ? (
        <Loading />
      ) : (
        <>
          <TopLoader />
          <Navbar isAuth={isAuth} />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/about" element={<About />} />

            <Route path="/login" element={isAuth ? <Home /> : <Login />} />
            <Route path="/register" element={isAuth ? <Home /> : <Register />} />
            <Route path="/verify" element={isAuth ? <Home /> : <Verify />} />
            <Route path="/forgot" element={isAuth ? <Home /> : <ForgotPassword />} />

            <Route
              path="/reset-password/:token"
              element={isAuth ? <Home /> : <ResetPassword />}
            />

            <Route
              path="/course/:id"
              element={<CourseDescription user={user} />}
            />

            <Route
              path="/payment-success/:id"
              element={isAuth ? <PaymentSuccess user={user} /> : <Login />}
            />

            <Route
              path="/:id/mycourse"
              element={isAuth ? <MyCourse user={user} /> : <Login />}
            />

            <Route
              path="/course/lecture/:id"
              element={isAuth ? <Lecture user={user} /> : <Login />}
            />

            <Route
              path="/admin/dashboard"
              element={isAuth ? <AdminDashboard user={user} /> : <Login />}
            />

            <Route
              path="/admin/course"
              element={isAuth ? <AdminCourses user={user} /> : <Login />}
            />

            <Route
              path="/admin/users"
              element={isAuth ? <AdminUsers user={user} /> : <Login />}
            />

            <Route
              path="/admin/subscriptions"
              element={isAuth ? <Subscriptions /> : <Login />}
            />
          </Routes>

          <Footer />
        </>
      )}
    </BrowserRouter>
  );
};

export default App;
