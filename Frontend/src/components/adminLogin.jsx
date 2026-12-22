
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Lock,
  Mail,
  Home,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Cpu,
} from "lucide-react";
import axios from "axios";
import { useNavigate, Navigate, Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Existing login check
  const user = localStorage.getItem("User");

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE}/admin/login`,
        formData,
        { withCredentials: true }
      );

      const { accessToken, refreshToken, admin } = response.data.data;

      // Preserve existing authentication storage structure.
      const userData = {
        accessToken,
        refreshToken,
        admin,
      };

      localStorage.setItem("User", JSON.stringify(userData));

      // Navigate without reloading the application.
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080f1f] px-4 py-12 sm:px-6">

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />
      <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      {/* Home Button */}
      <Link
        to="/"
        title="Go to Home"
        className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-orange-500/50 hover:text-orange-400 sm:right-8 sm:top-8"
      >
        <Home size={20} />
      </Link>

      {/* Main Layout */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger}
        className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#101b2e]/90 shadow-2xl backdrop-blur-xl lg:grid-cols-2"
      >

        {/* Left: Branding */}
        <motion.div
          variants={fadeUp}
          className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101b2e] via-[#14243c] to-[#0b1425] p-8 sm:p-12"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/10 blur-[80px]" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-[80px]" />

          <div className="relative">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
                <Bot size={27} />
              </div>

              <div>
                <p className="font-extrabold tracking-wide text-white">
                  AETHER<span className="text-orange-500">SWARM</span>
                </p>
                <p className="text-xs text-slate-500">
                  e-Yantra Lab · GEC Kishanganj
                </p>
              </div>
            </div>

            {/* Hero Content */}
            <div className="mt-16">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-400">
                <Cpu size={14} />
                Administrator Portal
              </span>

              <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl">
                Welcome
                <br />
                <span className="text-orange-500">Back, Admin.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-slate-400">
                Sign in to access your administrator dashboard, manage
                activities, coordinate projects, and keep the AetherSwarm
                platform running.
              </p>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="relative mt-14">
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "⚙️", title: "Management", desc: "Admin operations" },
                { icon: "🛡️", title: "Security", desc: "Protected access" },
                { icon: "🚀", title: "Projects", desc: "Track innovation" },
                { icon: "🤖", title: "Community", desc: "Manage activities" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <span className="text-xl">{item.icon}</span>
                  <p className="mt-2 text-sm font-bold text-white">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs text-slate-600">
              © {new Date().getFullYear()} e-Yantra Lab · GEC Kishanganj
            </p>
          </div>
        </motion.div>

        {/* Right: Login Form */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center p-6 sm:p-12"
        >
          <div className="w-full max-w-md">

            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                Secure Authentication
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-white">
                Admin Login
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Enter your administrator credentials to continue.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
                  Email Address
                </label>

                <div className="group flex items-center rounded-xl border border-slate-700 overflow-hidden bg-[#0b1425] transition focus-within:border-orange-500">
                  <Mail
                    size={19}
                    className="ml-4 shrink-0 text-orange-400"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="admin@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="username"
                    required
                    className="w-full px-3 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 autofill:bg-[#0b1425]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-slate-700 bg-[#0b1425] transition focus-within:border-orange-500">
                  <Lock
                    size={19}
                    className="ml-4 shrink-0 text-orange-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                    className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-slate-600"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="mr-4 text-slate-400 transition hover:text-orange-400"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  {error}
                </motion.div>
              )}

              {/* Submit */}
              <motion.button
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-4 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:from-orange-600 hover:to-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Sign In to Dashboard
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            </form>

            {/* Register */}
            <div className="mt-8 border-t border-white/10 pt-6 text-center">
              <p className="text-sm text-slate-400">
                New Admin?{" "}
                <Link
                  to="/admin-register"
                  className="font-bold text-orange-400 transition hover:text-orange-300"
                >
                  Register Here
                </Link>
              </p>

              <p className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-600">
                <ShieldCheck size={13} />
                Authorized administrator access only
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
