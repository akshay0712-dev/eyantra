
import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaListUl,
  FaSignOutAlt,
  FaUserShield,
  FaBars,
  FaTimes,
  FaExternalLinkAlt,
} from "react-icons/fa";

import {
  MdDashboardCustomize,
  MdManageAccounts,
  MdEmail,
} from "react-icons/md";

import { fadeIn } from "../../shared/varients";

const navigationItems = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: MdDashboardCustomize,
    end: true,
  },
  {
    name: "Event List",
    path: "/admin/events",
    icon: FaListUl,
  },
  {
    name: "Manage Developers",
    path: "/admin/manageDevelopers",
    icon: MdManageAccounts,
  },
  {
    name: "Contact Responses",
    path: "/admin/contactResponses",
    icon: MdEmail,
  },
];

const AdminLayout = () => {
  const navigate = useNavigate();

  const [canRegister, setCanRegister] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("User") || "null");
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    setCanRegister(user?.admin?.email === "akshay@gmail.com");
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("User");
    navigate("/admin-login", { replace: true });
  };

  const adminName = user?.admin?.name || "Administrator";
  const adminEmail = user?.admin?.email || "Admin Account";

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-orange-500/15 text-orange-400"
        : "text-slate-400 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 font-sans">

      {/* =========================================
          TOP NAVBAR
      ========================================= */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080f1f] text-white shadow-lg">
        <div className="flex h-[76px] items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Brand */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition hover:bg-white/10 md:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>

            <Link to="/" className="flex items-center gap-3">
              <img
                src="/image/geck.gif"
                alt="GEC Kishanganj"
                className="h-11 w-11 rounded-full bg-white object-contain p-1"
              />

              <div className="hidden sm:block">
                <h1 className="text-sm font-bold tracking-wide text-white">
                  e-Yantra Lab
                </h1>
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                  GEC Kishanganj
                </p>
              </div>
            </Link>

            <div className="hidden h-9 w-px bg-white/15 sm:block" />

            <a
              href="https://www.geckishanganj.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 sm:flex"
            >
              <img
                src="/image/e_yantra.svg"
                alt="e-Yantra"
                className="h-9 w-auto object-contain brightness-0 invert"
              />
              <FaExternalLinkAlt className="text-[10px] text-slate-500" />
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-5">

            {canRegister && (
              <Link
                to="/admin-register"
                className="hidden items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/20 sm:inline-flex"
              >
                <FaUserShield />
                Register Admin
              </Link>
            )}

            <div className="hidden items-center gap-3 border-l border-white/10 pl-5 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500/15 text-sm font-bold text-orange-400">
                {adminName.charAt(0).toUpperCase()}
              </div>

              <div className="max-w-[150px]">
                <p className="truncate text-xs font-semibold text-white">
                  {adminName}
                </p>
                <p className="truncate text-[10px] text-slate-400">
                  {adminEmail}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-3 py-2.5 text-xs font-semibold text-red-400 transition hover:bg-red-500 hover:text-white sm:px-4"
              aria-label="Logout"
            >
              <FaSignOutAlt />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* =========================================
          MAIN LAYOUT
      ========================================= */}
      <div className="relative flex flex-1">

        {/* Mobile Overlay */}
        {mobileMenuOpen && (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="fixed inset-0 z-30 bg-black/50 md:hidden"
          />
        )}

        {/* =========================================
            SIDEBAR
        ========================================= */}
        <aside
          className={`fixed bottom-0 left-0 top-[76px] z-40 flex w-[270px] flex-col border-r border-white/10 bg-[#080f1f] transition-transform duration-300 md:sticky md:top-[76px] md:h-[calc(100vh-76px)] md:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >

          {/* Sidebar Heading */}
          <div className="border-b border-white/10 px-6 py-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-orange-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
              Administration
            </div>

            <h2 className="text-xl font-bold text-white">
              Control Panel
            </h2>

            <p className="mt-1 text-xs leading-5 text-slate-400">
              Manage your e-Yantra Lab portal.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">

            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Workspace
            </p>

            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  end={item.end}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={navLinkClass}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="adminActiveIndicator"
                          className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-orange-500"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}

                      <Icon className="shrink-0 text-lg" />

                      <span>{item.name}</span>

                      {isActive && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-orange-400" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}

            {canRegister && (
              <>
                <div className="mb-3 mt-8 border-t border-white/10 pt-6">
                  <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Administration
                  </p>
                </div>

                <NavLink
                  to="/admin-register"
                  onClick={closeMobileMenu}
                  className={navLinkClass}
                >
                  <FaUserShield className="shrink-0 text-lg" />
                  <span>Register Admin</span>
                </NavLink>
              </>
            )}
          </nav>

          {/* Sidebar Bottom */}
          <div className="border-t border-white/10 p-5">
            <a
              href="https://www.geckishanganj.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl bg-white/5 p-3 transition hover:bg-white/10"
            >
              <div>
                <p className="text-xs font-semibold text-slate-300">
                  GEC Kishanganj
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Official Website
                </p>
              </div>

              <FaExternalLinkAlt className="text-xs text-orange-400" />
            </a>

            <p className="mt-4 text-center text-[10px] text-slate-600">
              AETHER SWARM • ADMIN PANEL
            </p>
          </div>
        </aside>

        {/* =========================================
            PAGE CONTENT
        ========================================= */}
        <main className="min-w-0 flex-1 overflow-x-hidden">
          <div className="min-h-full p-3 sm:p-5 lg:p-7">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
