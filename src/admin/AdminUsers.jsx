
import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  ShieldCheck,
  UserRound,
  RefreshCw,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";
import Layout from "./Utils/Layout";
import toast from "react-hot-toast";
import { server } from "../config";

const AdminUsers = ({ user }) => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState("");

  // Fetch all users
  const fetchUser = useCallback(
    async (signal, showLoader = false) => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        setError("");

        if (showLoader) {
          setRefreshing(true);
        }

        const { data } = await axios.get(`${server}/api/users`, {
          headers: {
            token,
          },
          timeout: 15000,
          signal,
        });

        if (!Array.isArray(data?.users)) {
          throw new Error("Invalid users response from server");
        }

        setUsers(data.users);
      } catch (err) {
        if (axios.isCancel(err) || err.code === "ERR_CANCELED") {
          return;
        }

        console.error("Fetch Users Error:", err);

        const status = err.response?.status;

        if (status === 401 || status === 403) {
          toast.error("You are not authorized to access this page.");
          navigate("/", { replace: true });
          return;
        }

        const message =
          err.response?.data?.message ||
          err.message ||
          "Unable to load users.";

        setError(message);

        if (!showLoader) {
          toast.error(message);
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [navigate]
  );

  // Check authorization and fetch users
  useEffect(() => {
    if (!user) return;

    if (user.mainrole !== "superadmin" || user.role !== "admin") {
      navigate("/", { replace: true });
      return;
    }

    const controller = new AbortController();

    fetchUser(controller.signal);

    return () => {
      controller.abort();
    };
  }, [user, navigate, fetchUser]);

  // Update user role
  const updateRole = async (id) => {
    if (!id || loadingId) return;

    const selectedUser = users.find((item) => item._id === id);

    if (!selectedUser) {
      toast.error("User not found.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to change the role of ${selectedUser.name}?`
    );

    if (!confirmed) return;

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login again.");
      navigate("/login", { replace: true });
      return;
    }

    try {
      setLoadingId(id);

      const { data } = await axios.put(
        `${server}/api/user/${id}`,
        {},
        {
          headers: {
            token,
          },
          timeout: 15000,
        }
      );

      toast.success(data?.message || "User role updated successfully.");

      // Refresh users after successful update
      await fetchUser(undefined, true);
    } catch (err) {
      console.error("Update Role Error:", err);

      const status = err.response?.status;

      if (status === 401 || status === 403) {
        toast.error("You are not authorized to perform this action.");
        navigate("/", { replace: true });
        return;
      }

      toast.error(
        err.response?.data?.message || "Error updating user role."
      );
    } finally {
      setLoadingId(null);
    }
  };

  // Refresh users manually
  const handleRefresh = () => {
    if (refreshing || loadingId) return;
    fetchUser(undefined, true);
  };

  // Wait for user information
  if (!user) {
    return (
      <Layout>
        <div className="flex min-h-[50vh] items-center justify-center">
          <LoaderCircle className="animate-spin text-gray-500" size={30} />
        </div>
      </Layout>
    );
  }

  // Only superadmin with admin role can access this page
  if (user.mainrole !== "superadmin" || user.role !== "admin") {
    return null;
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users size={22} className="text-blue-600" />
              </div>

              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-700">
                All Users
              </h1>
            </div>

            <p className="text-gray-500 text-sm mt-2">
              Manage registered users and their roles.
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing || loadingId !== null}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh Users"}
          </button>
        </div>

        {/* User Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Users</p>
                <h2 className="text-2xl font-bold text-gray-800 mt-1">
                  {loading ? "..." : users.length}
                </h2>
              </div>

              <div className="p-3 rounded-xl bg-blue-100">
                <Users className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Administrators</p>
                <h2 className="text-2xl font-bold text-gray-800 mt-1">
                  {loading
                    ? "..."
                    : users.filter((item) => item.role === "admin").length}
                </h2>
              </div>

              <div className="p-3 rounded-xl bg-green-100">
                <ShieldCheck className="text-green-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <AlertCircle className="text-red-500 shrink-0" size={20} />
              <p className="text-sm text-red-700">{error}</p>
            </div>

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="text-sm font-semibold text-red-700 hover:underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="animate-pulse space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-14 bg-gray-100 rounded-lg"
                />
              ))}
            </div>
          </div>
        ) : users.length === 0 && !error ? (
          /* Empty State */
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 py-16 px-5 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
              <UserRound size={26} className="text-gray-400" />
            </div>

            <h2 className="text-lg font-bold text-gray-800 mt-4">
              No Users Found
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Registered users will appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-100 text-gray-600 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="p-4 text-center">#</th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4 text-center">Role</th>
                      <th className="p-4 text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {users.map((item, index) => (
                      <tr
                        key={item._id}
                        className="border-b last:border-0 hover:bg-gray-50 transition"
                      >
                        <td className="p-4 text-center text-gray-500">
                          {index + 1}
                        </td>

                        <td className="p-4 font-semibold text-gray-800">
                          {item.name || "Unknown User"}
                        </td>

                        <td className="p-4 text-gray-600 text-sm">
                          {item.email || "No email"}
                        </td>

                        <td className="p-4 text-center">
                          <span
                            className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                              item.role === "admin"
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {item.role || "user"}
                          </span>
                        </td>

                        <td className="p-4 text-center">
                          <button
                            onClick={() => updateRole(item._id)}
                            disabled={loadingId !== null}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                              loadingId === item._id
                                ? "bg-gray-400 text-white cursor-not-allowed"
                                : "bg-black text-white hover:bg-gray-800"
                            } disabled:opacity-60 disabled:cursor-not-allowed`}
                          >
                            {loadingId === item._id
                              ? "Updating..."
                              : "Change Role"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {users.map((item) => (
                <div
                  key={item._id}
                  className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="min-w-0">
                      <h2 className="font-semibold text-gray-800 break-words">
                        {item.name || "Unknown User"}
                      </h2>

                      <p className="text-sm text-gray-500 mt-1 break-all">
                        {item.email || "No email"}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 px-2.5 py-1 text-xs font-semibold rounded-full ${
                        item.role === "admin"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {item.role || "user"}
                    </span>
                  </div>

                  <button
                    onClick={() => updateRole(item._id)}
                    disabled={loadingId !== null}
                    className="mt-4 w-full bg-black text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loadingId === item._id
                      ? "Updating..."
                      : "Change Role"}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default AdminUsers;
