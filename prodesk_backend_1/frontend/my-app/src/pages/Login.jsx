import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import googleLogo from "../assets/google_logo.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login-ProDesk";
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      if (res.data.requiresOTP) {
        localStorage.setItem("userId", res.data.userId);
        navigate("/verify-otp");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRedirect = () => {
    window.location.href = "http://localhost:5000/api/auth/google"; // your backend route
  };

  return (
    <div className="min-h-screen bg-red-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-red-300 rounded-3xl shadow-[0_10px_60px_rgba(0,0,0,0.1)] px-8 py-10 animate-fade-in">
        <h2 className="text-4xl font-extrabold text-center text-black-700 mb-8 tracking-tight">
          Stay Connected 🖇️
        </h2>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block mb-1 text-gray-900 font-semibold">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-900 font-semibold">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {loading ? (
            <button
              type="submit"
              disabled
              className="w-full bg-blue-300 text-white font-semibold text-sm py-2 rounded-lg transition-all duration-300 shadow-md"
            >
              <svg
                className="animate-spin h-4 w-4 text-white"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16z"
                />
              </svg>
              Sending Otp...
            </button>
          ) : (
            <button
              type="submit"
              className="w-full bg-blue-400 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md"
            >
              Send OTP
            </button>
          )}
        </form>

        <div className="my-6 flex items-center justify-between text-gray-600 text-sm">
          <div className="w-full border-t border-gray-600" />
          <span className="px-3">or</span>
          <div className="w-full border-t border-gray-600" />
        </div>

        <button
          onClick={handleGoogleRedirect}
          className="w-full flex items-center justify-center border border-gray-600 rounded-lg py-2 hover:bg-gray-100 transition-all duration-200 shadow-sm"
        >
          <img
            src={googleLogo}
            alt="Google"
            className="w-8 h-8 mr-3 rounded-full"
          />
          <span className="text-gray-700 font-medium">Login with Google</span>
        </button>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-medium hover:underline transition"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
