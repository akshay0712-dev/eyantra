import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { fadeIn } from "../../shared/varients";
import {
  FaCalendarAlt,
  FaUsers,
  FaCheckCircle,
  FaServer,
  FaClock,
  FaDatabase,
  FaMemory,
  FaBolt,
  FaSyncAlt,
  FaArrowRight,
  FaExclamationTriangle,
} from "react-icons/fa";

const API_BASE = import.meta.env.VITE_API_BASE;

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// Format date
const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Invalid date";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Format server uptime (seconds -> days, hours, minutes, seconds)

const formatUptime = (uptime) => {
  if (!uptime) return "—";

  const totalSeconds = Number.parseInt(String(uptime).replace(/s$/i, ""), 10);

  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return "—";
  }

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts = [];

  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}m`);

  if (seconds || parts.length === 0) {
    parts.push(`${seconds}s`);
  }

  return parts.join(" ");
};

// Event statistics card
const StatCard = ({ title, value, icon: Icon, description, accent }) => {
  const accentStyles = {
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
  };

 
  

  return (
    <motion.div
      variants={fadeUp}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h3 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>

          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${accentStyles[accent]}`}
        >
          <Icon />
        </div>
      </div>

      <div className="relative mt-5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full w-2/3 rounded-full ${
            accent === "orange"
              ? "bg-orange-500"
              : accent === "green"
                ? "bg-emerald-500"
                : "bg-blue-500"
          }`}
        />
      </div>
    </motion.div>
  );
};

// Server metric card
const MetricCard = ({ label, value, icon: Icon, color = "orange" }) => {
  const colors = {
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${colors[color]}`}
      >
        <Icon />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500">{label}</p>

        <p className="mt-1 truncate text-sm font-bold text-slate-800">
          {value ?? "—"}
        </p>
      </div>
    </div>
  );
};

// Event publication badge
const StatusBadge = ({ published }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
      published
        ? "bg-emerald-50 text-emerald-700"
        : "bg-amber-50 text-amber-700"
    }`}
  >
    <span
      className={`h-1.5 w-1.5 rounded-full ${
        published ? "bg-emerald-500" : "bg-amber-500"
      }`}
    />

    {published ? "Published" : "Draft"}
  </span>
);

const Dashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalEvents: 0,
    publishedEvents: 0,
    upcomingEvents: 0,
  });

  const [user, setUser] = useState("Admin");

  const [status, setStatus] = useState("Checking server...");
  const [healthData, setHealthData] = useState(null);

  const [metrics, setMetrics] = useState({
    latency: "Checking...",
    dbStatus: "Checking...",
    uptime: "—",
  });

  const [recentEvents, setRecentEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState("");

  const [healthLoading, setHealthLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
   const [nextRefresh, setNextRefresh] = useState(60);


  // ------------------------------------------------
  // Admin information + server health monitoring
  // ------------------------------------------------
  useEffect(() => {
    let mounted = true;
    let inFlight = false;
    let controller;

    try {
      const userData = JSON.parse(localStorage.getItem("User") || "null");

      if (userData?.admin?.name) {
        setUser(userData.admin.name);
      }
    } catch {
      setUser("Admin");
    }

    const fetchHealth = async () => {
      if (inFlight) return;

      inFlight = true;
      controller = new AbortController();

      const start = performance.now();

      try {
        const response = await fetch(`${API_BASE}/health`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Health check failed: ${response.status}`);
        }

        const data = await response.json();

        const latency = `${Math.round(performance.now() - start)} ms`;

        if (!mounted) return;

        if (data.status === "ok") {
          setStatus("All systems operational");
          setHealthData(data);

          const db = data.db || "Connected";

          setMetrics({
            latency,
            dbStatus: db,
            uptime: formatUptime(data.uptime),
          });
        } else {
          setStatus("Some issues detected");
          setHealthData(data);

          setMetrics((prev) => ({
            ...prev,
            latency,
            dbStatus: data.db || "Check required",
            uptime: formatUptime(data.uptime),
          }));
        }
      } catch (error) {
        if (error.name === "AbortError") return;

        if (!mounted) return;

        setStatus("Server unavailable");
        setHealthData(null);

        setMetrics({
          latency: "N/A",
          dbStatus: "Offline",
          uptime: "—",
        });
      } finally {
        inFlight = false;

        if (mounted) {
          setHealthLoading(false);
        }
      }
    };

    fetchHealth();

    const healthInterval = setInterval(() => {
    setNextRefresh(60);
    fetchHealth();
  }, 60000);

  return () => {
    mounted = false;
    clearInterval(healthInterval);
    controller?.abort();
  };
  }, []);

  useEffect(() => {
  const countdownInterval = setInterval(() => {
    setNextRefresh((prev) => Math.max(0, prev - 1));
  }, 1000);

  return () => clearInterval(countdownInterval);
}, []);

  // ------------------------------------------------
  // Fetch admin events
  // ------------------------------------------------
  useEffect(() => {
    let mounted = true;

    const fetchAdminEvents = async () => {
      setEventsLoading(true);
      setEventsError("");

      try {
        const response = await axios.get(`${API_BASE}/events/admin`, {
          withCredentials: true,
        });

        const data = response.data?.data || [];

        if (!mounted) return;

        const now = new Date();

        const published = data.filter((event) => event.isPublished).length;

        const upcoming = data.filter(
          (event) => new Date(event.date) > now,
        ).length;

        setStats({
          totalEvents: data.length,
          publishedEvents: published,
          upcomingEvents: upcoming,
        });

        // Copy before sorting to avoid mutating API response data.
        const sorted = [...data].sort(
          (a, b) => new Date(b.date) - new Date(a.date),
        );

        setRecentEvents(sorted.slice(0, 5));
      } catch (error) {
        if (!mounted) return;

        if (error.response?.status === 401) {
          localStorage.removeItem("User");
          navigate("/admin-login", { replace: true });
          return;
        }

        console.error("Error fetching admin events:", error);

        setEventsError(
          error.response?.data?.message ||
            "Unable to load events. Please try again.",
        );
      } finally {
        if (mounted) {
          setEventsLoading(false);
        }
      }
    };

    fetchAdminEvents();

    return () => {
      mounted = false;
    };
  }, [navigate, refreshKey]);

  // Refresh dashboard events
  const refreshDashboard = () => {
  setNextRefresh(60);
  setRefreshKey((prev) => prev + 1);
};

  const isHealthy = status === "All systems operational";

  return (
    <motion.div
      variants={fadeIn("up", 40, 0)}
      initial="hidden"
      animate="show"
      className="min-h-[80vh] space-y-8 rounded-2xl bg-slate-50 p-3 font-sans sm:p-5 md:p-7"
    >
      {/* ==========================================
          WELCOME HEADER
      ========================================== */}
      <section className="relative overflow-hidden rounded-3xl bg-[#080f1f] p-6 text-white shadow-xl md:p-9">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />

        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-[90px]" />

        <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue-500/10 blur-[90px]" />

        <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
              Admin Control Centre
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Welcome back, <span className="text-orange-400">{user}</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 md:text-base">
              Manage events, monitor your server, and keep track of the e-Yantra
              Lab activities from one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={refreshDashboard}
              disabled={eventsLoading}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaSyncAlt className={eventsLoading ? "animate-spin" : ""} />
              Refresh
            </button>

            <div className="rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20">
              e-Yantra Lab
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-orange-400" />

            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>

          <div className="hidden h-4 w-px bg-white/20 sm:block" />

          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                isHealthy ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />

            {status}
          </div>
        </div>
      </section>

      {/* ==========================================
          EVENT STATISTICS
      ========================================== */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Overview
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900 md:text-2xl">
              Event Statistics
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              A quick overview of your event activity.
            </p>
          </div>

          <span className="text-xs font-medium text-slate-400">
            Live data from your dashboard
          </span>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          <StatCard
            title="Total Events"
            value={eventsLoading ? "..." : stats.totalEvents}
            icon={FaCalendarAlt}
            description="All events in the system"
            accent="orange"
          />

          <StatCard
            title="Published Events"
            value={eventsLoading ? "..." : stats.publishedEvents}
            icon={FaCheckCircle}
            description="Events visible to visitors"
            accent="green"
          />

          <StatCard
            title="Upcoming Events"
            value={eventsLoading ? "..." : stats.upcomingEvents}
            icon={FaUsers}
            description="Events scheduled for the future"
            accent="blue"
          />
        </motion.div>
      </section>

      {/* ==========================================
          SERVER HEALTH
      ========================================== */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 md:p-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
                <FaServer />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Server Health
                </h2>

                <p className="text-xs text-slate-500">
                  Backend and database monitoring
                </p>
              </div>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold ${
              isHealthy
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isHealthy ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />

            {status}
          </span>
        </div>

        <div className="p-5 md:p-6">
          {healthLoading ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-20 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard
                  label="API Latency"
                  value={metrics.latency}
                  icon={FaBolt}
                  color="orange"
                />

                <MetricCard
                  label="Database"
                  value={metrics.dbStatus}
                  icon={FaDatabase}
                  color="green"
                />

                <MetricCard
                  label="Server Uptime"
                  value={metrics.uptime}
                  icon={FaClock}
                  color="blue"
                />

                <MetricCard
                  label="Memory Used"
                  value={healthData?.memory?.heapUsed || "—"}
                  icon={FaMemory}
                  color="purple"
                />
              </div>

              {healthData && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
                  <p className="text-xs text-slate-500">
                    Last checked:{" "}
                    <span className="font-semibold text-slate-700">
                      {healthData.timestamp
                        ? new Date(healthData.timestamp).toLocaleTimeString(
                            "en-IN",
                          )
                        : "Recently"}
                    </span>
                  </p>

                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>

                    <span>
                      Next refresh in{" "}
                      <span className="font-semibold tabular-nums text-orange-400">
                        {nextRefresh}s
                      </span>
                    </span>
                  </div>
                </div>
              )}

              {!healthData && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <FaExclamationTriangle className="mt-0.5 text-amber-600" />

                  <div>
                    <p className="text-sm font-semibold text-amber-800">
                      Unable to retrieve server metrics
                    </p>

                    <p className="mt-1 text-xs text-amber-700">
                      Check whether your backend is running and the health
                      endpoint is accessible.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ==========================================
          RECENT EVENTS
      ========================================== */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 md:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Event Management
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Recent Events
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your latest five events, sorted by date.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/manageEvents")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#080f1f] px-4 py-3 text-xs font-bold text-white transition hover:bg-orange-600"
          >
            Manage Events
            <FaArrowRight />
          </button>
        </div>

        <div className="p-5 md:p-6">
          {eventsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-14 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : eventsError ? (
            <div className="rounded-xl border border-red-100 bg-red-50 p-6 text-center">
              <FaExclamationTriangle className="mx-auto text-2xl text-red-500" />

              <p className="mt-3 text-sm font-semibold text-red-700">
                {eventsError}
              </p>

              <button
                onClick={refreshDashboard}
                className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          ) : recentEvents.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[550px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                    <th className="pb-4 pr-4 font-semibold">Event</th>
                    <th className="pb-4 pr-4 font-semibold">Date</th>
                    <th className="pb-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentEvents.map((event) => (
                    <tr
                      key={event._id}
                      className="border-b border-slate-50 transition hover:bg-orange-50/40"
                    >
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                            <FaCalendarAlt />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {event.title || "Untitled Event"}
                            </p>

                            {event.subTitle && (
                              <p className="mt-1 max-w-xs truncate text-xs text-slate-400">
                                {event.subTitle}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="py-4 pr-4 text-sm text-slate-600">
                        {formatDate(event.date)}
                      </td>

                      <td className="py-4">
                        <StatusBadge published={event.isPublished} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-xl bg-slate-50 px-5 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-orange-500">
                <FaCalendarAlt />
              </div>

              <h3 className="mt-4 font-bold text-slate-800">
                No events available
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Your recently created events will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          FOOTER NOTE
      ========================================== */}
      <div className="flex flex-col items-center justify-center gap-2 pb-2 text-center">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="h-px w-8 bg-orange-300" />
          AETHER SWARM
          <span className="h-px w-8 bg-orange-300" />
        </div>

        <p className="text-xs text-slate-400">
          Manage, monitor and grow your e-Yantra Lab activities.
        </p>
      </div>
    </motion.div>
  );
};

export default Dashboard;
