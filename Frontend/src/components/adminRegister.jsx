
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Lock,
  Mail,
  User,
  Home,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const initialState = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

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

const InputField = ({
  icon: Icon,
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  showPassword,
  togglePassword,
}) => {
  const isPassword = type === "password";
  const inputType = isPassword
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-slate-300"
      >
        {label}
      </label>

      <div
        className={`group relative flex items-center rounded-xl border bg-[#0b1425] transition ${
          error
            ? "border-red-500/70"
            : "border-slate-700 focus-within:border-orange-500"
        }`}
      >
        <Icon
          size={19}
          className={`ml-4 shrink-0 ${
            error ? "text-red-400" : "text-orange-400"
          }`}
        />

        <input
          id={name}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={
            name === "password"
              ? "new-password"
              : name === "confirmPassword"
                ? "new-password"
                : name === "email"
                  ? "email"
                  : "name"
          }
          className="w-full bg-transparent px-3 py-3.5 text-sm text-white outline-none placeholder:text-slate-600"
        />

        {isPassword && (
          <button
            type="button"
            onClick={togglePassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="mr-4 text-slate-400 transition hover:text-orange-400"
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle size={13} />
          {error}
        </p>
      )}
    </div>
  );
};

const AdminRegister = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [canRegister, setCanRegister] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    try {
      const user = localStorage.getItem("User");

      if (user) {
        const parsedUser = JSON.parse(user);
        const adminEmail = parsedUser?.admin?.email;

        setCanRegister(adminEmail === "akshay@gmail.com" || adminEmail === "admin@gmail.com");
        // mail:admin@gmail.com 
      // password: Admin1
      }
    } catch (err) {
      console.error("Invalid user data in localStorage:", err);
      setCanRegister(false);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setMessage("");
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (loading) return;

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      // Preserve the existing API payload.
      await axios.post(
        `${import.meta.env.VITE_API_BASE}/admin/register`,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          confirmPassword: form.confirmPassword,
        }
      );

      setSuccess(true);
      setMessage("Registration successful! Redirecting...");

      setForm(initialState);

      setTimeout(() => {
        navigate("/");
      }, 1800);
    } catch (error) {
      setSuccess(false);
      setMessage(
        error.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080f1f]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-orange-500" />
          <p className="mt-4 text-sm text-slate-400">
            Verifying access...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080f1f] px-4 py-12 sm:px-6">

      {/* Background */}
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

      {!canRegister ? (
        /* Unauthorized Screen */
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md rounded-3xl border border-red-500/20 bg-[#111c30] p-8 text-center shadow-2xl sm:p-10"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
            <ShieldCheck size={34} />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-white">
            Access Restricted
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            You don't have permission to access the administrator registration
            portal. This area is restricted to authorized administrators.
          </p>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Registration Access
            </p>
            <p className="mt-2 font-semibold text-orange-400">
              Authorized Administrator Only
            </p>
          </div>

          <p className="mt-5 text-sm text-slate-400">
            Already have an account?
          </p>

          <Link
            to="/admin-login"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Admin Login <ArrowRight size={16} />
          </Link>

          <Link
            to="/"
            className="mt-5 block text-sm text-slate-500 transition hover:text-white"
          >
            Return to Homepage
          </Link>
        </motion.div>
      ) : (
        /* Registration Layout */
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

              <div className="mt-16">
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-400">
                  <Cpu size={14} />
                  Admin Portal
                </span>

                <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl">
                  Join the
                  <br />
                  <span className="text-orange-500">Control Center.</span>
                </h1>

                <p className="mt-6 max-w-md text-base leading-8 text-slate-400">
                  Create an administrator account to help manage the
                  AetherSwarm platform and support the e-Yantra Lab community.
                </p>
              </div>
            </div>

            <div className="relative mt-14">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "⚙️", title: "Manage", desc: "Platform operations" },
                  { icon: "🛡️", title: "Secure", desc: "Admin access" },
                  { icon: "🚀", title: "Innovate", desc: "Build new ideas" },
                  { icon: "🤖", title: "Collaborate", desc: "Grow the community" },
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

          {/* Right: Form */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center p-6 sm:p-12"
          >
            <div className="w-full max-w-md">
              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                  Create Account
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-white">
                  Admin Register
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Fill in your details to create a new administrator account.
                </p>
              </div>

              <form onSubmit={handleRegister} className="space-y-5">
                <InputField
                  icon={User}
                  name="name"
                  label="Full Name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                />

                <InputField
                  icon={Mail}
                  name="email"
                  label="Email Address"
                  type="email"
                  placeholder="admin@example.com"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                />

                <InputField
                  icon={Lock}
                  name="password"
                  label="Password"
                  type="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  error={errors.password}
                  showPassword={showPassword}
                  togglePassword={() => setShowPassword((prev) => !prev)}
                />

                <InputField
                  icon={Lock}
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                  showPassword={showConfirmPassword}
                  togglePassword={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                />

                {message && (
                  <div
                    role="status"
                    className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${
                      success
                        ? "border-green-500/20 bg-green-500/10 text-green-400"
                        : "border-red-500/20 bg-red-500/10 text-red-400"
                    }`}
                  >
                    {success ? (
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    )}
                    {message}
                  </div>
                )}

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
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Admin Account
                      <ArrowRight size={18} />
                    </>
                  )}
                </motion.button>
              </form>

              <div className="mt-8 border-t border-white/10 pt-6 text-center">
                <p className="text-sm text-slate-400">
                  Already have an account?{" "}
                  <Link
                    to="/admin-login"
                    className="font-bold text-orange-400 transition hover:text-orange-300"
                  >
                    Login here
                  </Link>
                </p>

                <p className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-600">
                  <Lock size={12} />
                  Restricted administrator registration
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default AdminRegister;
