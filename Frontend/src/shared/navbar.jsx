
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const resourceLinks = [
  { label: "Video Lectures", path: "/video-lectures", icon: "▶" },
  { label: "Documents", path: "/documents", icon: "▤" },
  { label: "Facilities", path: "/facilities", icon: "⚙" },
];

const projectLinks = [
  { label: "Ongoing Projects", path: "/onGoingProjects", icon: "◈" },
  { label: "Exhibition", path: "/exhibition", icon: "▣" },
  { label: "Competition", path: "/competition", icon: "🏆" },
];

const studentLinks = [
  { label: "Representatives", path: "/student-representatives" },
  { label: "Participants", path: "/participants" },
];

const navLinks = [
  { label: "About", path: "/about" },
  { label: "Coordinator", path: "/coordinator" },
  { label: "Collaboration", path: "/collaboration" },
  { label: "Contact Us", path: "/contact" },
  { label: "Developer", path: "/developer" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const closeMenu = () => {
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const isActive = (path) => location.pathname === path;

  const isDropdownActive = (links) =>
    links.some((link) => isActive(link.path));

  const dropdownClass = (active) =>
    `flex items-center gap-2 transition-colors duration-200 ${
      active ? "text-orange-400" : "text-slate-300 hover:text-orange-400"
    }`;

  const renderDropdown = (title, links, id) => {
    const active = isDropdownActive(links);

    return (
      <div
        className="relative"
        onMouseEnter={() => setActiveDropdown(id)}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <button
          onClick={() =>
            setActiveDropdown(activeDropdown === id ? null : id)
          }
          aria-expanded={activeDropdown === id}
          className={`${dropdownClass(active)} py-3 text-sm font-semibold`}
        >
          {title}
          <span
            className={`text-[10px] transition-transform duration-200 ${
              activeDropdown === id ? "rotate-180" : ""
            }`}
          >
            ▼
          </span>
        </button>

        <AnimatePresence>
          {activeDropdown === id && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="absolute top-full left-0 pt-3 w-60 z-50"
            >
              <div className="bg-slate-900 border border-white/10 rounded-xl shadow-2xl shadow-black/30 p-2 overflow-hidden">
                <div className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
                  {title}
                </div>

                {links.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition ${
                      isActive(link.path)
                        ? "bg-orange-500/10 text-orange-400"
                        : "text-slate-300 hover:bg-white/5 hover:text-orange-400"
                    }`}
                  >
                    <span className="text-orange-500">{link.icon}</span>
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const renderAetherDropdown = () => {
    const aetherPaths = [
      "/student-representatives",
      "/participants",
    ];

    const active = aetherPaths.some(isActive);

    return (
      <div
        className="relative"
        onMouseEnter={() => setActiveDropdown("aether")}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <button
          onClick={() =>
            setActiveDropdown(
              activeDropdown === "aether" ? null : "aether"
            )
          }
          aria-expanded={activeDropdown === "aether"}
          className={`${dropdownClass(active)} py-3 text-sm font-semibold`}
        >
          AetherSwarm
          <span
            className={`text-[10px] transition-transform duration-200 ${
              activeDropdown === "aether" ? "rotate-180" : ""
            }`}
          >
            ▼
          </span>
        </button>

        <AnimatePresence>
          {activeDropdown === "aether" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.18 }}
              className="absolute top-full right-0 pt-3 w-64 z-50"
            >
              <div className="bg-slate-900 border border-white/10 rounded-xl shadow-2xl p-2">
                <div className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
                  AetherSwarm
                </div>

                <Link
                  to="/coordinator"
                  onClick={closeMenu}
                  className="block px-3 py-3 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-orange-400 transition"
                >
                  <span className="text-orange-500 mr-3">◈</span>
                  Coordinator
                </Link>

                <div className="border-t border-white/10 my-2" />

                <div className="px-3 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Students
                </div>

                {studentLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={`block px-3 py-3 rounded-lg text-sm transition ${
                      isActive(link.path)
                        ? "bg-orange-500/10 text-orange-400"
                        : "text-slate-300 hover:bg-white/5 hover:text-orange-400"
                    }`}
                  >
                    <span className="text-orange-500 mr-3">↳</span>
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">

        {/* MAIN NAVBAR */}
        <div className="min-h-[82px] flex items-center justify-between gap-5">

          {/* BRAND LOGOS */}
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/" onClick={closeMenu} className="flex items-center">
              <img
                src="/image/geck.gif"
                alt="GEC Kishanganj"
                className="h-12 md:h-14 w-auto object-contain rounded-full"
              />
            </Link>

            <div className="h-10 w-px bg-white/20" />

            <a
              href="https://www.geckishanganj.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              <img
                src="/image/e_yantra.svg"
                alt="e-Yantra"
                className="h-10 md:h-12 w-auto max-w-[100px] object-contain"
              />
            </a>
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden xl:flex items-center gap-6">

            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors ${
                  isActive(link.path)
                    ? "text-orange-400"
                    : "text-slate-300 hover:text-orange-400"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {renderDropdown("Resources", resourceLinks, "resources")}
            {renderDropdown("Projects", projectLinks, "projects")}

            {navLinks.slice(2, 3).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors ${
                  isActive(link.path)
                    ? "text-orange-400"
                    : "text-slate-300 hover:text-orange-400"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {renderAetherDropdown()}

            {navLinks.slice(3).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors ${
                  isActive(link.path)
                    ? "text-orange-400"
                    : "text-slate-300 hover:text-orange-400"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* MOBILE / TABLET TOGGLE */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden w-11 h-11 rounded-xl border border-white/10 bg-white/5 text-white flex items-center justify-center text-xl hover:bg-orange-500 transition"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden overflow-visible border-t border-white/10"
            >
              <div className="py-5 flex flex-col gap-1 max-h-[75vh] overflow-y-auto">

                {navLinks.slice(0, 2).map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={`px-4 py-3 rounded-lg text-sm font-semibold ${
                      isActive(link.path)
                        ? "text-orange-400 bg-orange-500/10"
                        : "text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* RESOURCE MOBILE DROPDOWN */}
                <div>
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === "resources" ? null : "resources"
                      )
                    }
                    className="w-full flex justify-between items-center px-4 py-3 text-sm font-semibold text-slate-300"
                  >
                    Resources
                    <span>{activeDropdown === "resources" ? "−" : "+"}</span>
                  </button>

                  {activeDropdown === "resources" && (
                    <div className="ml-4 border-l border-orange-500/30 pl-3">
                      {resourceLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          onClick={closeMenu}
                          className="block px-4 py-3 text-sm text-slate-400 hover:text-orange-400"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* PROJECT MOBILE DROPDOWN */}
                <div>
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === "projects" ? null : "projects"
                      )
                    }
                    className="w-full flex justify-between items-center px-4 py-3 text-sm font-semibold text-slate-300"
                  >
                    Projects
                    <span>{activeDropdown === "projects" ? "−" : "+"}</span>
                  </button>

                  {activeDropdown === "projects" && (
                    <div className="ml-4 border-l border-orange-500/30 pl-3">
                      {projectLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          onClick={closeMenu}
                          className="block px-4 py-3 text-sm text-slate-400 hover:text-orange-400"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/collaboration"
                  onClick={closeMenu}
                  className="px-4 py-3 text-sm font-semibold text-slate-300 hover:text-orange-400"
                >
                  Collaboration
                </Link>

                {/* AETHERSWARM MOBILE DROPDOWN */}
                <div>
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === "aether" ? null : "aether"
                      )
                    }
                    className="w-full flex justify-between items-center px-4 py-3 text-sm font-semibold text-slate-300"
                  >
                    AetherSwarm
                    <span>{activeDropdown === "aether" ? "−" : "+"}</span>
                  </button>

                  {activeDropdown === "aether" && (
                    <div className="ml-4 border-l border-orange-500/30 pl-3">
                      <Link
                        to="/coordinator"
                        onClick={closeMenu}
                        className="block px-4 py-3 text-sm text-slate-400 hover:text-orange-400"
                      >
                        Coordinator
                      </Link>

                      <div className="px-4 py-2 text-xs uppercase tracking-widest text-slate-500">
                        Students
                      </div>

                      {studentLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          onClick={closeMenu}
                          className="block px-4 py-3 text-sm text-slate-400 hover:text-orange-400"
                        >
                          ↳ {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {navLinks.slice(3).map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={`px-4 py-3 text-sm font-semibold rounded-lg ${
                      isActive(link.path)
                        ? "text-orange-400 bg-orange-500/10"
                        : "text-slate-300 hover:text-orange-400"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="mt-4 mx-4 p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                  <p className="text-orange-400 font-bold text-sm">
                    e-Yantra Lab
                  </p>
                  <p className="text-slate-400 text-xs mt-1">
                    Government Engineering College, Kishanganj
                  </p>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
