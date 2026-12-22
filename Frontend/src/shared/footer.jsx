
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "About Us", path: "/about" },
      { label: "Coordinator", path: "/coordinator" },
      { label: "Collaboration", path: "/collaboration" },
      { label: "Contact Us", path: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Video Lectures", path: "/video-lectures" },
      { label: "Documents", path: "/documents" },
      { label: "Facilities", path: "/facilities" },
    ],
  },
  {
    title: "Projects & Community",
    links: [
      { label: "Ongoing Projects", path: "/onGoingProjects" },
      { label: "Exhibition", path: "/exhibition" },
      { label: "Competition", path: "/competition" },
      { label: "Representatives", path: "/student-representatives" },
      { label: "Participants", path: "/participants" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white overflow-hidden">

      {/* TOP ACCENT */}
      <div className="h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-yellow-400" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* MAIN FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-12 py-16 md:py-20"
        >

          {/* BRAND SECTION */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/image/geck.gif"
                alt="GEC Kishanganj Logo"
                className="h-16 w-auto object-contain rounded-full"
              />

              <div className="h-10 w-px bg-white/20" />

              <img
                src="/image/e_yantra.svg"
                alt="e-Yantra Logo"
                className="h-12 w-auto max-w-[100px] object-contain"
              />
            </Link>

            <h2 className="text-2xl font-extrabold mt-8 leading-tight">
              Engineering
              <span className="text-orange-500"> Innovation.</span>
            </h2>

            <p className="text-slate-400 text-sm leading-7 mt-4 max-w-sm">
              Welcome to e-Yantra Lab at Government Engineering College,
              Kishanganj. A space for creativity, interdisciplinary learning,
              technology and practical engineering.
            </p>

            {/* LOCATION */}
            <a
              href="https://maps.app.goo.gl/C4dsR1JaaVNWVXcb7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-7 group"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 4.68 5.4 10.72 6.71 12.12a1 1 0 0 0 1.58 0C13.6 19.72 19 13.68 19 9c0-3.87-3.13-7-7-7m0 18C9.5 17 7 12.85 7 9a5 5 0 1 1 10 0c0 3.85-2.5 8-5 11m0-13a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
                </svg>
              </div>

              <div>
                <p className="text-white text-sm font-semibold group-hover:text-orange-400 transition">
                  Find Our Location ↗
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Government Engineering College, Kishanganj
                </p>
              </div>
            </a>
          </div>

          {/* LINK GROUPS */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-white font-bold text-base mb-7">
                {group.title}
                <span className="block w-8 h-1 bg-orange-500 rounded-full mt-3" />
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-slate-400 hover:text-orange-400 hover:translate-x-1 inline-flex items-center transition-all duration-200"
                    >
                      <span className="text-orange-500 mr-2 text-xs">›</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </motion.div>

        {/* ADMIN / QUICK ACCESS */}
        <div className="border-t border-white/10 py-7 flex flex-col md:flex-row justify-between items-center gap-5">
          <div>
            <p className="text-white font-semibold text-sm">
              Quick Access
            </p>
            <p className="text-slate-500 text-xs mt-1">
              Administrative and development resources
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/developer"
              className="px-5 py-2.5 rounded-lg border border-white/10 text-slate-300 text-sm hover:border-orange-500 hover:text-orange-400 transition"
            >
              Developer
            </Link>

            <Link
              to="/admin-login"
              className="px-5 py-2.5 rounded-lg bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition"
            >
              Admin Login ↗
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-white/10 py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} e-Yantra Lab, GEC Kishanganj.
            All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Crafted with
            <span className="text-red-500 text-base">♥</span>
            for Innovation.
          </p>

          <Link
            to="/"
            className="hover:text-orange-400 transition"
          >
            Back to top ↑
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
