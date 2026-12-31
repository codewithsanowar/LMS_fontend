
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import axios from "axios";
import toast from "react-hot-toast";

import {
  Users,
  BookOpen,
  GraduationCap,
  Search,
  RefreshCw,
  UserRound,
  IndianRupee,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import Layout from "./Utils/Layout";
import usePageTitle from "../hooks/usePageTitle";
import { server } from "../config";

const Subscriptions = () => {
  const [users, setUsers] = useState([]);
  const [courseStats, setCourseStats] = useState([]);
  usePageTitle("Subscriptions");

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandedUser, setExpandedUser] = useState(null);
  const [error, setError] = useState("");

  const [stats, setStats] = useState({
    totalStudents: 0,
    totalEnrollments: 0,
    totalCourses: 0,
  });

  // Fetch subscription data
  const fetchSubscriptions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login again.");
        toast.error("Please login again");
        return;
      }

      const { data } = await axios.get(
        `${server}/api/admin/subscriptions`,
        {
          headers: {
            token,
          },
          timeout: 20000,
        }
      );


      if (!data) {
        throw new Error("Empty response from server");
      }

      const fetchedUsers = Array.isArray(data.users)
        ? data.users
        : [];

      const fetchedCourseStats = Array.isArray(data.courseStats)
        ? data.courseStats
        : [];

      // Calculate statistics from actual response data
      const totalStudents =
        Number(data.totalStudents) || fetchedUsers.length;

      const totalEnrollments =
        Number(data.totalEnrollments) ||
        fetchedUsers.reduce(
          (total, user) =>
            total +
            (Array.isArray(user.subscription)
              ? user.subscription.filter(Boolean).length
              : 0),
          0
        );

      const totalCourses =
        Number(data.totalCourses) || fetchedCourseStats.length;

      setUsers(fetchedUsers);
      setCourseStats(fetchedCourseStats);

      setStats({
        totalStudents,
        totalEnrollments,
        totalCourses,
      });
    } catch (err) {
      console.error("Subscription Error:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch subscriptions";

      setError(message);

      if (err.response?.status === 401) {
        toast.error("Session expired. Please login again.");
      } else if (err.response?.status === 403) {
        toast.error("Admin access required.");
      } else {
        toast.error(message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSubscriptions();
  }, [fetchSubscriptions]);

  // Search students and courses
  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return users;

    return users.filter((user) => {
      const studentMatch =
        user.name?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query);

      const courseMatch = user.subscription?.some((course) =>
        course?.title?.toLowerCase().includes(query)
      );

      return studentMatch || courseMatch;
    });
  }, [users, search]);

  // Currency formatter
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(price) || 0);
  };

  return (
    <Layout>
      <div className="relative min-h-screen overflow-hidden bg-[#080808] px-4 py-6 text-white sm:px-6 md:px-8">

        {/* Background Effects */}
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-purple-600/10 blur-[130px]" />

        <div className="relative z-10">

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
                Admin Dashboard
              </p>

              <h1 className="text-3xl font-bold sm:text-4xl">
                Course Subscriptions
              </h1>

              <p className="mt-2 text-sm text-gray-400">
                Track student purchases and course enrollments.
              </p>
            </div>

            <button
              onClick={fetchSubscriptions}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold transition hover:border-orange-500/50 hover:bg-orange-500/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />

              Refresh Data
            </button>

          </div>

          {/* Statistics Cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

            <StatCard
              title="Enrolled Students"
              value={stats.totalStudents}
              icon={<Users size={22} />}
              color="text-orange-400"
              loading={loading}
            />

            <StatCard
              title="Total Enrollments"
              value={stats.totalEnrollments}
              icon={<GraduationCap size={22} />}
              color="text-purple-400"
              loading={loading}
            />

            <StatCard
              title="Purchased Courses"
              value={stats.totalCourses}
              icon={<BookOpen size={22} />}
              color="text-green-400"
              loading={loading}
            />

          </div>

          {/* Course Statistics */}
          <section className="mb-10">

            <div className="mb-5">
              <h2 className="text-xl font-bold">
                Course-wise Enrollments
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                See how many students have purchased each course.
              </p>
            </div>

            {loading ? (
              <Loading />
            ) : courseStats.length === 0 ? (
              <EmptyState message="No course enrollments found." />
            ) : (

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {courseStats.map((course) => (
                  <div
                    key={course.courseId}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40"
                  >

                    <div className="flex items-center gap-4">

                      {course.image ? (
                        <img
                          src={`${server}/${course.image}`}
                          alt={course.title || "Course"}
                          loading="lazy"
                          className="h-16 w-20 rounded-xl object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="flex h-16 w-20 items-center justify-center rounded-xl bg-white/10">
                          <BookOpen className="text-gray-400" />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">

                        <h3 className="truncate font-bold">
                          {course.title || "Untitled Course"}
                        </h3>

                        <p className="mt-1 text-sm text-gray-400">
                          {course.students || 0} students enrolled
                        </p>

                        <p className="mt-1 flex items-center gap-1 text-xs text-orange-400">
                          <IndianRupee size={12} />
                          {formatPrice(course.price)}
                        </p>

                      </div>

                    </div>

                  </div>
                ))}

              </div>
            )}

          </section>

          {/* Student Details */}
          <section>

            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>
                <h2 className="text-xl font-bold">
                  Student Purchase Details
                </h2>

                <p className="mt-1 text-sm text-gray-400">
                  View every student's purchased courses.
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full sm:max-w-sm">

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search student or course..."
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500"
                />

              </div>

            </div>

            {/* Student Table */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">

              {loading ? (
                <Loading />
              ) : error ? (
                <div className="p-10 text-center">
                  <p className="mb-4 text-sm text-red-400">
                    {error}
                  </p>

                  <button
                    onClick={fetchSubscriptions}
                    className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    Try Again
                  </button>
                </div>
              ) : filteredUsers.length === 0 ? (
                <EmptyState message="No matching students found." />
              ) : (

                <div className="overflow-x-auto">

                  <table className="w-full min-w-[750px] text-left">

                    <thead className="border-b border-white/10 bg-white/[0.04]">

                      <tr>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                          Student
                        </th>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                          Email
                        </th>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                          Enrollments
                        </th>

                        <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                          Action
                        </th>

                      </tr>

                    </thead>

                    <tbody className="divide-y divide-white/10">

                      {filteredUsers.map((user) => (

                        <React.Fragment key={user._id}>

                          <tr className="transition hover:bg-white/[0.03]">

                            <td className="px-5 py-5">

                              <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/10 text-orange-400">
                                  <UserRound size={19} />
                                </div>

                                <span className="font-semibold">
                                  {user.name || "Unknown Student"}
                                </span>

                              </div>

                            </td>

                            <td className="px-5 py-5 text-sm text-gray-400">
                              {user.email || "No email"}
                            </td>

                            <td className="px-5 py-5">

                              <span className="rounded-lg border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-400">
                                {user.subscription?.filter(Boolean).length || 0} Courses
                              </span>

                            </td>

                            <td className="px-5 py-5">

                              <button
                                onClick={() =>
                                  setExpandedUser(
                                    expandedUser === user._id
                                      ? null
                                      : user._id
                                  )
                                }
                                className="flex items-center gap-2 cursor-pointer rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 transition hover:border-orange-500/40 hover:text-orange-400"
                              >
                                View Courses

                                {expandedUser === user._id ? (
                                  <ChevronUp size={15} />
                                ) : (
                                  <ChevronDown size={15} />
                                )}

                              </button>

                            </td>

                          </tr>

                          {/* Expanded Courses */}
                          {expandedUser === user._id && (

                            <tr>

                              <td
                                colSpan={4}
                                className="bg-white/[0.02] px-5 py-5"
                              >

                                <h4 className="mb-4 text-sm font-bold text-orange-400">
                                  Purchased Courses
                                </h4>

                                {user.subscription?.filter(Boolean).length ? (

                                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                                    {user.subscription
                                      .filter(Boolean)
                                      .map((course) => (

                                        <div
                                          key={course._id}
                                          className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                                        >

                                          <p className="font-semibold">
                                            {course.title || "Untitled Course"}
                                          </p>

                                          <p className="mt-2 text-xs text-gray-400">
                                            Price: {formatPrice(course.price)}
                                          </p>

                                        </div>

                                      ))}

                                  </div>

                                ) : (

                                  <p className="text-sm text-gray-400">
                                    No courses found for this student.
                                  </p>

                                )}

                              </td>

                            </tr>

                          )}

                        </React.Fragment>

                      ))}

                    </tbody>

                  </table>

                </div>

              )}

            </div>

          </section>

        </div>
      </div>
    </Layout>
  );
};

// Statistics Card
const StatCard = ({
  title,
  value,
  icon,
  color,
  loading,
}) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/20">

    <div className="mb-4 flex items-center justify-between">

      <p className="text-sm text-gray-400">
        {title}
      </p>

      <span className={color}>
        {icon}
      </span>

    </div>

    <h3 className="text-3xl font-bold">
      {loading ? (
        <span className="inline-block h-8 w-12 animate-pulse rounded bg-white/10" />
      ) : (
        value.toLocaleString("en-IN")
      )}
    </h3>

  </div>
);

// Loading
const Loading = () => (
  <div className="flex justify-center p-12">
    <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-500/20 border-t-orange-500" />
  </div>
);

// Empty State
const EmptyState = ({ message }) => (
  <div className="p-10 text-center text-sm text-gray-400">
    {message}
  </div>
);

export default Subscriptions;
