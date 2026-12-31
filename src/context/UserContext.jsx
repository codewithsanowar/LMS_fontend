
import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useRef,
  useState,
} from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { server } from "../config";

export const UserContext = createContext(null);

export const UserContextProvider = ({ children }) => {
  // STATES
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const authRequestRef = useRef(0);
  const actionLockRef = useRef(false);

  // COMMON ERROR HANDLER
  const getErrorMessage = (error, fallback) => {
    return (
      error.response?.data?.message ||
      error.message ||
      fallback
    );
  };

  // REGISTER USER
  const registerUser = async (name, email, password, navigate) => {
    if (actionLockRef.current) return;

    actionLockRef.current = true;
    setBtnLoading(true);

    try {
      const { data } = await axios.post(
        `${server}/api/user/register`,
        {
          name: name.trim(),
          email: email.trim(),
          password,
        },
        { timeout: 15000 }
      );

      if (!data?.activationToken) {
        throw new Error("Activation token was not received.");
      }

      localStorage.setItem(
        "activationToken",
        data.activationToken
      );

      toast.success(data.message || "Registration successful!");
      navigate("/verify");
    } catch (error) {
      console.error("Register User Error:", error);

      toast.error(
        getErrorMessage(error, "Unable to register. Please try again.")
      );
    } finally {
      actionLockRef.current = false;
      setBtnLoading(false);
    }
  };

  // LOGIN USER
  const loginUser = async (
    email,
    password,
    navigate,
    fetchMyCourse
  ) => {
    if (actionLockRef.current) return;

    actionLockRef.current = true;
    setBtnLoading(true);

    try {
      const { data } = await axios.post(
        `${server}/api/user/login`,
        {
          email: email.trim(),
          password,
        },
        { timeout: 15000 }
      );

      if (!data?.token || !data?.user) {
        throw new Error("Invalid login response from server.");
      }

      localStorage.setItem("token", data.token);

      setUser(data.user);
      setIsAuth(true);
      setAuthError(null);

      toast.success(data.message || "Login successful!");

      navigate("/");

      if (typeof fetchMyCourse === "function") {
        try {
          await fetchMyCourse();
        } catch (error) {
          console.error("Fetch Enrolled Courses Error:", error);
        }
      }
    } catch (error) {
      console.error("Login User Error:", error);

      toast.error(
        getErrorMessage(error, "Login failed. Please try again.")
      );
    } finally {
      actionLockRef.current = false;
      setBtnLoading(false);
    }
  };

  // VERIFY OTP
  const verifyOtp = async (otp, navigate) => {
    if (actionLockRef.current) return;

    const activationToken = localStorage.getItem("activationToken");

    if (!activationToken) {
      toast.error(
        "Activation session expired. Please register again."
      );

      navigate("/register");
      return;
    }

    actionLockRef.current = true;
    setBtnLoading(true);

    try {
      const { data } = await axios.post(
        `${server}/api/user/verify`,
        {
          otp,
          activationToken,
        },
        { timeout: 15000 }
      );

      localStorage.removeItem("activationToken");

      toast.success(
        data.message || "Account verified successfully!"
      );

      navigate("/login");
    } catch (error) {
      console.error("Verify OTP Error:", error);

      toast.error(
        getErrorMessage(
          error,
          "OTP verification failed. Please try again."
        )
      );
    } finally {
      actionLockRef.current = false;
      setBtnLoading(false);
    }
  };

  // FETCH AUTHENTICATED USER
  const fetchUser = useCallback(async (signal) => {
    const requestId = ++authRequestRef.current;
    const token = localStorage.getItem("token");

    if (!token) {
      setUser(null);
      setIsAuth(false);
      setLoading(false);
      setAuthError(null);
      return;
    }

    try {
      setLoading(true);
      setAuthError(null);

      const { data } = await axios.get(
        `${server}/api/user/me`,
        {
          headers: { token },
          timeout: 15000,
          signal,
        }
      );

      if (requestId !== authRequestRef.current) return;

      if (!data?.user) {
        throw new Error("Invalid user response from server.");
      }

      setUser(data.user);
      setIsAuth(true);
      setAuthError(null);
    } catch (error) {
      if (
        axios.isCancel(error) ||
        error.code === "ERR_CANCELED" ||
        signal?.aborted
      ) {
        return;
      }

      if (requestId !== authRequestRef.current) return;

      console.error("Fetch User Error:", error);

      const status = error.response?.status;

      if (status === 401 || status === 403) {
        localStorage.removeItem("token");
        setUser(null);
        setIsAuth(false);

        setAuthError(
          "Your session has expired. Please login again."
        );
      } else {
        setAuthError(
          getErrorMessage(
            error,
            "Unable to verify your session."
          )
        );
      }
    } finally {
      if (
        requestId === authRequestRef.current &&
        !signal?.aborted
      ) {
        setLoading(false);
      }
    }
  }, []);

  // INITIAL AUTHENTICATION CHECK
  useEffect(() => {
    const controller = new AbortController();

    fetchUser(controller.signal);

    return () => {
      controller.abort();
      authRequestRef.current++;
    };
  }, [fetchUser]);

  // LOGOUT USER
  const logoutUser = () => {
    localStorage.removeItem("token");

    setUser(null);
    setIsAuth(false);
    setAuthError(null);

    toast.success("Logged out successfully!");
  };

  // CONTEXT PROVIDER
  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        isAuth,
        setIsAuth,
        btnLoading,
        loading,
        authError,
        registerUser,
        loginUser,
        verifyOtp,
        fetchUser,
        logoutUser,
      }}
    >
      {children}

      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "10px",
            fontSize: "14px",
          },
        }}
      />
    </UserContext.Provider>
  );
};

// CUSTOM HOOK
export const UserData = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error(
      "UserData must be used inside UserContextProvider."
    );
  }

  return context;
};
