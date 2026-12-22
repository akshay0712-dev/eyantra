
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

// --------------------------------------------------
// ANIMATIONS
// --------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

const getSafeUrl = (url) => {
  if (!url || typeof url !== "string") return null;

  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {
    return null;
  }

  return null;
};

// --------------------------------------------------
// SOCIAL ICONS
// --------------------------------------------------

const socialIcons = {
  github: (
    <path
      fill="currentColor"
      d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.07c-3.1.68-3.75-1.31-3.75-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.29-.5-1.43.11-2.98 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.55.23 2.69.12 2.98.71.78 1.14 1.78 1.14 3.01 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06V22c0 .29.2.63.76.53A11.1 11.1 0 0 0 12 .9Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM7.93 18.73H4.98V9.24h2.95v9.49ZM6.45 7.94a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.28 10.79h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.51V9.24h2.83v1.3h.04c.39-.75 1.36-1.54 2.8-1.54 2.99 0 3.55 1.97 3.55 4.53v5.2Z"
    />
  ),
  instagram: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </>
  ),
  email: (
    <>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
};

const SocialLink = ({ type, href }) => {
  if (!href) return null;

  const isEmail = type === "email";
  const safeUrl = isEmail
    ? typeof href === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(href)
      ? `mailto:${href}`
      : null
    : getSafeUrl(href);

  if (!safeUrl) return null;

  const labels = {
    github: "GitHub",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    email: "Email",
  };

  const colors = {
    github: "hover:bg-slate-800 hover:text-white",
    linkedin: "hover:bg-blue-600 hover:text-white",
    instagram: "hover:bg-pink-600 hover:text-white",
    email: "hover:bg-orange-500 hover:text-white",
  };

  return (
    <a
      href={safeUrl}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
      aria-label={labels[type]}
      title={labels[type]}
      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-all duration-300 hover:-translate-y-1 ${colors[type]}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        aria-hidden="true"
      >
        {socialIcons[type]}
      </svg>
    </a>
  );
};

// --------------------------------------------------
// DEVELOPER CARD
// --------------------------------------------------

const DeveloperCard = ({ dev, index }) => {
  const [imageError, setImageError] = useState(false);

  const hasSocialLinks = Boolean(
    dev.github || dev.linkedin || dev.instagram || dev.email
  );

  return (
    <motion.article
      variants={fadeUp}
      custom={index}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-300 hover:shadow-2xl hover:shadow-slate-300/50"
    >
      {/* Top Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300" />

      {/* Profile Image */}
      <div className="relative px-6 pt-8">
        <div className="absolute right-6 top-7">
          <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-green-700">
            Developer
          </span>
        </div>

        <div className="relative mx-auto h-32 w-32">
          <div className="absolute -inset-2 rounded-full border border-dashed border-orange-300 transition-transform duration-700 group-hover:rotate-180" />

          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white bg-orange-50 shadow-lg">
            {dev.avatar && !imageError ? (
              <img
                src={dev.avatar}
                alt={`${dev.name} profile`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-100 to-slate-200 text-4xl font-extrabold text-orange-600">
                {getInitials(dev.name) || "D"}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Developer Details */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-6 text-center">
        <h3 className="text-xl font-extrabold text-slate-900 transition-colors group-hover:text-orange-600">
          {dev.name}
        </h3>

        {dev.batch && (
          <span className="mx-auto mt-2 inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
            Batch {dev.batch}
          </span>
        )}

        <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-slate-500">
          {dev.department || "Developer"}
        </p>

        {dev.registrationNumber && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Registration Number
            </p>
            <p className="mt-1 font-mono text-xs text-slate-600">
              {dev.registrationNumber}
            </p>
          </div>
        )}

        {/* Social Links */}
        {hasSocialLinks ? (
          <div className="mt-auto flex justify-center gap-3 border-t border-slate-100 pt-5">
            <SocialLink type="github" href={dev.github} />
            <SocialLink type="linkedin" href={dev.linkedin} />
            <SocialLink type="instagram" href={dev.instagram} />
            <SocialLink type="email" href={dev.email} />
          </div>
        ) : (
          <div className="mt-auto border-t border-slate-100 pt-5">
            <span className="text-xs text-slate-400">
              Social profiles coming soon
            </span>
          </div>
        )}
      </div>

      {/* Hover Accent */}
      <div className="h-0.5 w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
};

// --------------------------------------------------
// LOADING SKELETON
// --------------------------------------------------

const DeveloperSkeleton = () => (
  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6">
    <div className="mx-auto h-32 w-32 animate-pulse rounded-full bg-slate-200" />
    <div className="mx-auto mt-8 h-5 w-36 animate-pulse rounded bg-slate-200" />
    <div className="mx-auto mt-4 h-4 w-24 animate-pulse rounded bg-slate-100" />
    <div className="mx-auto mt-5 h-4 w-48 animate-pulse rounded bg-slate-100" />
    <div className="mx-auto mt-8 h-9 w-32 animate-pulse rounded bg-slate-100" />
  </div>
);

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const Developer = () => {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const navigate = useNavigate();

  // Preserve the existing admin UI behavior.
  // This is only a visibility check, not authorization.
  const isAdmin = (() => {
    try {
      return Boolean(localStorage.getItem("User"));
    } catch {
      return false;
    }
  })();

  useEffect(() => {
    const controller = new AbortController();

    const fetchDevelopers = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_BASE}/developers`,
          { signal: controller.signal }
        );

        if (!data.success && !Array.isArray(data.data)) {
          throw new Error(data.message || "Unable to load developer profiles.");
        }

        setDevelopers(Array.isArray(data.data) ? data.data : []);
      } catch (err) {
        if (err.code === "ERR_CANCELED") return;

        console.error("Failed to fetch developers:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load developer profiles. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDevelopers();

    return () => controller.abort();
  }, [retryCount]);

  // Dynamic statistics
  const stats = useMemo(() => {
    const departments = new Set(
      developers.map((dev) => dev.department).filter(Boolean)
    );

    const profilesWithLinks = developers.filter(
      (dev) => dev.github || dev.linkedin || dev.instagram || dev.email
    ).length;

    return {
      total: developers.length,
      departments: departments.size,
      connected: profilesWithLinks,
    };
  }, [developers]);

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-800">
      {/* ==========================================
          HERO SECTION
      ========================================== */}
      <section className="relative overflow-hidden bg-[#080f1f] px-5 pb-24 pt-20 text-white sm:px-8 lg:pt-28">
        {/* Background Effects */}
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-orange-500/15 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          {/* Hero Content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                Built with passion & code
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-8 text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Meet the
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">
                Developers.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg"
            >
              Behind every great digital experience is a team of curious minds,
              creative thinkers, and problem solvers. Meet the people who
              bring the e-Yantra Lab website to life.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4"
            >
              <a
                href="#developer-team"
                className="rounded-xl bg-orange-500 px-7 py-3.5 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
              >
                Meet the Team <span className="ml-2">↓</span>
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-orange-400 hover:bg-white/5"
              >
                <span className="mr-2">⌘</span> Explore GitHub
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-wrap items-center gap-6 border-t border-white/10 pt-7"
            >
              <div>
                <p className="text-2xl font-extrabold text-white">01</p>
                <p className="mt-1 text-xs text-slate-400">Ideas to Reality</p>
              </div>
              <div className="h-10 w-px bg-white/15" />
              <div>
                <p className="text-2xl font-extrabold text-white">∞</p>
                <p className="mt-1 text-xs text-slate-400">Possibilities</p>
              </div>
              <div className="h-10 w-px bg-white/15" />
              <div>
                <p className="text-2xl font-extrabold text-orange-400">Code</p>
                <p className="mt-1 text-xs text-slate-400">Create. Improve. Repeat.</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Terminal Visual */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-r from-orange-500/20 to-blue-500/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101a2d] shadow-2xl">
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <span className="font-mono text-xs text-slate-400">
                  developer.js
                </span>

                <span className="text-xs text-slate-500">JS</span>
              </div>

              {/* Code */}
              <div className="overflow-x-auto p-6 font-mono text-xs leading-8 sm:p-8 sm:text-sm">
                <div className="text-slate-500">
                  {"// The people behind the pixels"}
                </div>

                <div>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-300">developer</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-yellow-300">{"{"}</span>
                </div>

                <div className="pl-5">
                  <span className="text-orange-300">curiosity</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-300">"infinite"</span>,
                </div>

                <div className="pl-5">
                  <span className="text-orange-300">creativity</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-300">true</span>,
                </div>

                <div className="pl-5">
                  <span className="text-orange-300">teamwork</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-green-300">"always"</span>,
                </div>

                <div className="pl-5">
                  <span className="text-orange-300">bugs</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-orange-400">"eventually fixed"</span>
                </div>

                <div>
                  <span className="text-yellow-300">{"}"}</span>;
                </div>

                <div className="mt-5">
                  <span className="text-purple-400">function</span>{" "}
                  <span className="text-blue-300">buildSomethingGreat</span>
                  <span className="text-white">() {"{"}</span>
                </div>

                <div className="pl-5">
                  <span className="text-purple-400">return</span>{" "}
                  <span className="text-green-300">
                    "Ideas become reality."
                  </span>
                  ;
                </div>

                <div>
                  <span className="text-white">{"}"}</span>
                </div>

                <div className="mt-5 text-slate-500">
                  {"// Endlessly learning, always building."}
                </div>

                <div className="mt-2 flex items-center gap-2 text-green-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                  <span>Build successful</span>
                  <span className="animate-pulse">_</span>
                </div>
              </div>

              {/* Terminal Footer */}
              <div className="flex items-center justify-between border-t border-white/10 bg-black/10 px-5 py-3 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                <span>e-Yantra Lab</span>
                <span>Made with ♥ & code</span>
              </div>
            </div>

            {/* Floating Label */}
            <div className="absolute -bottom-6 -left-5 rounded-xl border border-white/10 bg-slate-800 px-5 py-3 shadow-xl sm:-left-8">
              <p className="text-xs text-slate-400">Our philosophy</p>
              <p className="mt-1 font-bold text-orange-400">
                Learn. Build. Ship.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          TEAM STATS
      ========================================== */}
      <section className="relative z-10 mx-auto -mt-8 max-w-5xl px-5">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-300/30 sm:grid-cols-3">
          {[
            {
              number: loading ? "—" : stats.total,
              label: "Developers",
              icon: "👨‍💻",
            },
            {
              number: loading ? "—" : stats.departments,
              label: "Departments",
              icon: "🎓",
            },
            {
              number: loading ? "—" : stats.connected,
              label: "Connected Profiles",
              icon: "🌐",
            },
          ].map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center justify-center gap-4 px-6 py-7 ${
                index !== 2 ? "border-b border-slate-100 sm:border-b-0 sm:border-r" : ""
              }`}
            >
              <span className="text-3xl">{item.icon}</span>
              <div>
                <p className="text-2xl font-black text-slate-900">
                  {item.number}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          DEVELOPERS SECTION
      ========================================== */}
      <section
        id="developer-team"
        className="px-5 py-24 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                The People Behind the Project
              </span>

              <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl md:text-5xl">
                Meet Our <span className="text-orange-500">Developers.</span>
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                The minds and hands behind the design, development, and
                technology of this platform.
              </p>
            </motion.div>

            {isAdmin && (
              <button
                onClick={() => navigate("/admin/manageDevelopers")}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-500"
              >
                <span>⚙</span>
                Manage Developers
                <span>→</span>
              </button>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <DeveloperSkeleton key={index} />
              ))}
            </div>
          )}

          {/* Error */}
          <AnimatePresence>
            {!loading && error && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-10 text-center shadow-sm"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl">
                  ⚠️
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  Couldn't Load Developers
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {error}
                </p>

                <button
                  onClick={() => setRetryCount((prev) => prev + 1)}
                  className="mt-7 rounded-xl bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-orange-600"
                >
                  Try Again ↻
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty State */}
          {!loading && !error && developers.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="text-5xl">👨‍💻</div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                No Developer Profiles Yet
              </h3>
              <p className="mt-3 text-sm text-slate-500">
                Developer profiles will appear here once they are added.
              </p>
            </div>
          )}

          {/* Developer Cards */}
          {!loading && !error && developers.length > 0 && (
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.08 }}
              className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {developers.map((dev, index) => (
                <DeveloperCard
                  key={
                    dev._id ||
                    `${dev.name}-${dev.registrationNumber || index}`
                  }
                  dev={dev}
                  index={index}
                />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* ==========================================
          DEVELOPER PHILOSOPHY
      ========================================== */}
      <section className="relative overflow-hidden bg-[#080f1f] px-5 py-20 text-white sm:px-8">
        <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-5xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            More Than Just Code
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            Great Things Are Built
            <br />
            <span className="text-orange-500">Together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Every line of code represents an idea. Every feature represents a
            problem solved. And every improvement represents a team committed
            to learning and building something better.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-orange-500 px-7 py-3.5 font-bold text-white transition hover:bg-orange-600"
            >
              Explore Open Source
            </a>

            <a
              href="#developer-team"
              className="rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-orange-400 hover:bg-white/5"
            >
              Back to Developers ↑
            </a>
          </div>
        </motion.div>
      </section>

      {/* ==========================================
          FOOTER MESSAGE
      ========================================== */}
      <section className="bg-white px-5 py-8 text-center">
        <p className="font-mono text-sm text-slate-500">
          <span className="text-orange-500">{"<"}</span>
          Built with passion by the developers of e-Yantra Lab
          <span className="text-orange-500">{" />"}</span>
        </p>

        <p className="mt-2 text-xs text-slate-400">
          Government Engineering College, Kishanganj
        </p>
      </section>
    </div>
  );
};

export default Developer;
