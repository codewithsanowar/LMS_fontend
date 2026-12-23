
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "./Utils/Layout";
import axios from "axios";
import { server } from "../main";
import {
  BookOpen,
  Layers,
  PlayCircle,
  Users,
  TrendingUp,
  GraduationCap,
  ArrowUpRight,
  Sparkles,
  LayoutDashboard,
} from "lucide-react";

const AdminDashbord = ({ user }) => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalCourses: 0,
    totalChapters: 0,
    totalLectures: 0,
    totalUsers: 0,
  });

  const [loading, setLoading] = useState(true);

  async function fetchStats() {
    try {
      const { data } = await axios.get(`${server}/api/stats`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      setStats(data.stats);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (user && user.role !== "admin") {
      navigate("/");
    }
  }, [user, navigate]);

  if (user && user.role !== "admin") return null;

  const statCards = [
    {
      title: "Total Courses",
      value: stats.totalCourses,
      icon: BookOpen,
      color: "orange",
      description: "Courses available",
      gradient: "from-orange-500/20 to-orange-600/5",
      iconBg: "bg-orange-500/15",
      iconColor: "text-orange-400",
      border: "hover:border-orange-500/50",
    },
    {
      title: "Total Chapters",
      value: stats.totalChapters,
      icon: Layers,
      color: "purple",
      description: "Learning chapters",
      gradient: "from-purple-500/20 to-purple-600/5",
      iconBg: "bg-purple-500/15",
      iconColor: "text-purple-400",
      border: "hover:border-purple-500/50",
    },
    {
      title: "Total Lectures",
      value: stats.totalLectures,
      icon: PlayCircle,
      color: "blue",
      description: "Video lectures",
      gradient: "from-blue-500/20 to-blue-600/5",
      iconBg: "bg-blue-500/15",
      iconColor: "text-blue-400",
      border: "hover:border-blue-500/50",
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "emerald",
      description: "Registered students",
      gradient: "from-emerald-500/20 to-emerald-600/5",
      iconBg: "bg-emerald-500/15",
      iconColor: "text-emerald-400",
      border: "hover:border-emerald-500/50",
    },
  ];

  return (
    <Layout>
      <div className="relative space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-orange-400 text-sm font-semibold mb-2">
              <Sparkles size={16} />
              ADMIN CONTROL CENTER
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
              Dashboard <span className="text-orange-500">Overview</span>
            </h1>

            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Manage your platform and track your learning community.
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/[0.04]">
            <div className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
            <span className="text-sm text-gray-300 font-medium">
              Admin Panel Active
            </span>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-r from-orange-600/20 via-purple-600/10 to-transparent p-5 sm:p-7">
          <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full bg-orange-500/10 blur-[80px]" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-orange-400 mb-3">
                <GraduationCap size={22} />
                <span className="text-sm font-semibold tracking-wide">
                  LEARNING MANAGEMENT SYSTEM
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Welcome to Admin Dashboard!
              </h2>

              <p className="text-gray-400 mt-2 text-sm">
                Everything you need to manage your courses in one place.
              </p>
            </div>

            <div className="hidden sm:flex h-20 w-20 items-center justify-center rounded-2xl bg-orange-500/10 border border-orange-500/20">
              <LayoutDashboard size={42} className="text-orange-400" />
            </div>
          </div>
        </div>

        {/* Stats Heading */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Platform Statistics
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Your platform performance at a glance.
            </p>
          </div>

          <button
            onClick={fetchStats}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.05] text-gray-300 hover:bg-orange-500/10 hover:text-orange-400 transition text-sm"
          >
            <TrendingUp size={16} />
            Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {statCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                style={{ animationDelay: `${index * 100}ms` }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.gradient} bg-[#111111] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${item.border}`}
              >
                {/* Background Glow */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/[0.03] blur-2xl group-hover:scale-150 transition-transform duration-500" />

                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">
                      {item.title}
                    </p>

                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
                      {loading ? (
                        <span className="inline-block h-9 w-16 rounded-md bg-white/10 animate-pulse" />
                      ) : (
                        item.value ?? 0
                      )}
                    </h3>
                  </div>

                  <div className={`h-14 w-14 rounded-2xl ${item.iconBg} flex items-center justify-center border border-white/5 group-hover:rotate-6 group-hover:scale-110 transition-all duration-300`}>
                    <Icon size={27} className={item.iconColor} />
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                  <span className="text-xs text-gray-400">
                    {item.description}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className={`${item.iconColor} group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Course Management */}
          <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 hover:border-orange-500/30 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-11 w-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <BookOpen className="text-orange-400" size={23} />
              </div>

              <div>
                <h3 className="text-white font-bold">Course Management</h3>
                <p className="text-gray-500 text-xs">Learning content overview</p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-6">
              Manage your courses, organize chapters, and add new lectures to
              keep your learning platform updated.
            </p>
          </div>

          {/* Student Management */}
          <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 hover:border-purple-500/30 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-11 w-11 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <Users className="text-purple-400" size={23} />
              </div>

              <div>
                <h3 className="text-white font-bold">Student Community</h3>
                <p className="text-gray-500 text-xs">User activity overview</p>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-6">
              Keep track of your registered users and grow your online learning
              community through quality educational content.
            </p>
          </div>

        </div>

      </div>
    </Layout>
  );
};

export default AdminDashbord;
