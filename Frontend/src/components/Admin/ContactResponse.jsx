
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import axios from "axios";
import {
  FiMail,
  FiTrash2,
  FiUser,
  FiEye,
  FiSearch,
  FiRefreshCw,
  FiUsers,
  FiBriefcase,
  FiFilter,
  FiX,
  FiInbox,
  FiAlertCircle,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import ViewContactModal from "../models/ViewContact.modal.jsx";

import {
  showSuccess,
  showError,
} from "../../utils/toastUtils.js";

// =========================================
// ANIMATIONS
// =========================================

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

// =========================================
// MAIN COMPONENT
// =========================================

const ContactResponse = () => {
  const navigate = useNavigate();

  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedContact, setSelectedContact] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  const [deleting, setDeleting] = useState(null);

  // =========================================
  // FETCH CONTACT RESPONSES
  // =========================================

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_BASE}/contact`,
        { withCredentials: true }
      );

      setContacts(
        Array.isArray(data.data) ? data.data : []
      );
    } catch (err) {
      console.error("Failed to fetch contact responses:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        showError("Session expired. Please log in again.");
        navigate("/admin-login", { replace: true });
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to fetch contact responses. Please try again."
        );

        showError("Failed to fetch contact responses.");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  // =========================================
  // UNIQUE DEPARTMENTS
  // =========================================

  const departments = useMemo(() => {
    return [
      ...new Set(
        contacts
          .map((contact) => contact.department)
          .filter(Boolean)
      ),
    ].sort();
  }, [contacts]);

  // =========================================
  // FILTER CONTACTS
  // =========================================

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        [
          contact.name,
          contact.email,
          contact.department,
          contact.projectName,
          contact.projectDetail,
        ].some((value) =>
          String(value || "").toLowerCase().includes(query)
        );

      const matchesDepartment =
        departmentFilter === "all" ||
        contact.department === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [contacts, search, departmentFilter]);

  // =========================================
  // DELETE CONTACT RESPONSE
  // =========================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact response? This action cannot be undone."
    );

    if (!confirmed) return;

    setDeleting(id);

    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE}/contact/delete/${id}`,
        { withCredentials: true }
      );

      setContacts((prev) =>
        prev.filter((contact) => contact._id !== id)
      );

      if (selectedContact?._id === id) {
        setSelectedContact(null);
      }

      showSuccess("Contact response deleted successfully!");
    } catch (err) {
      console.error("Delete contact error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        showError("Session expired. Please log in again.");
        navigate("/admin-login", { replace: true });
        return;
      }

      showError(
        err.response?.data?.message ||
          "Failed to delete contact response."
      );
    } finally {
      setDeleting(null);
    }
  };

  // =========================================
  // VIEW CONTACT
  // =========================================

  const handleView = (contact) => {
    setSelectedContact(contact);
  };

  // =========================================
  // CLEAR FILTERS
  // =========================================

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("all");
  };

  // =========================================
  // STATISTICS
  // =========================================

  const statistics = [
    {
      label: "Total Responses",
      value: contacts.length,
      description: "All received inquiries",
      icon: FiMail,
      color: "orange",
    },
    {
      label: "Departments",
      value: departments.length,
      description: "Departments represented",
      icon: FiBriefcase,
      color: "blue",
    },
    {
      label: "Matching Results",
      value: filteredContacts.length,
      description: "Responses matching your filters",
      icon: FiUsers,
      color: "green",
    },
  ];

  // =========================================
  // RENDER
  // =========================================

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="space-y-8 pb-8"
    >
      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <motion.section
        variants={fadeUp}
        className="relative overflow-hidden rounded-3xl bg-[#080f1f] p-6 text-white shadow-xl md:p-9"
      >
        {/* Background Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />

        {/* Background Glow */}
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-500/20 blur-[90px]" />
        <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue-500/10 blur-[90px]" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
              <FiMail />
              Communication Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Contact{" "}
              <span className="text-orange-400">Responses</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 md:text-base">
              Manage inquiries, review project proposals, and
              stay connected with people reaching out to
              e-Yantra Lab.
            </p>
          </div>

          <button
            onClick={fetchContacts}
            disabled={loading}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-orange-400 hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiRefreshCw
              className={loading ? "animate-spin" : ""}
            />
            Refresh Responses
          </button>
        </div>
      </motion.section>

      {/* =====================================
          STATISTICS
      ===================================== */}

      <motion.section
        variants={fadeUp}
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {statistics.map((stat) => {
          const Icon = stat.icon;

          const colorStyles = {
            orange: "bg-orange-50 text-orange-600",
            blue: "bg-blue-50 text-blue-600",
            green: "bg-emerald-50 text-emerald-600",
          };

          return (
            <div
              key={stat.label}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <h3 className="mt-2 text-3xl font-bold text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>

              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${colorStyles[stat.color]}`}
              >
                <Icon />
              </div>
            </div>
          );
        })}
      </motion.section>

      {/* =====================================
          SEARCH & FILTER
      ===================================== */}

      <motion.section
        variants={fadeUp}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <div className="mb-5 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
            <FiFilter />
          </div>

          <div>
            <h2 className="font-bold text-slate-800">
              Search & Filter
            </h2>
            <p className="text-xs text-slate-400">
              Find specific contact responses.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          {/* Search */}
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, project..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
            />
          </div>

          {/* Department Filter */}
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 md:w-56"
          >
            <option value="all">All Departments</option>

            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          {/* Clear Filters */}
          {(search || departmentFilter !== "all") && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
            >
              <FiX />
              Clear Filters
            </button>
          )}
        </div>
      </motion.section>

      {/* =====================================
          CONTACT DIRECTORY
      ===================================== */}

      <motion.section
        variants={fadeUp}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Inbox
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Received Inquiries
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage submitted contact forms.
            </p>
          </div>

          <span className="w-fit rounded-lg bg-orange-50 px-3 py-2 text-xs font-bold text-orange-600">
            {filteredContacts.length} Responses
          </span>
        </div>

        {/* Table Content */}
        <div className="p-5 md:p-6">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : error ? (
            /* Error State */
            <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-center">
              <FiAlertCircle className="mx-auto text-3xl text-red-500" />

              <h3 className="mt-3 font-bold text-red-700">
                Unable to load responses
              </h3>

              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>

              <button
                onClick={fetchContacts}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#080f1f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                <FiRefreshCw />
                Try Again
              </button>
            </div>
          ) : filteredContacts.length === 0 ? (
            /* Empty State */
            <div className="rounded-xl bg-slate-50 px-5 py-14 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-orange-500">
                <FiInbox />
              </div>

              <h3 className="mt-4 font-bold text-slate-800">
                {contacts.length === 0
                  ? "No contact responses yet"
                  : "No matching responses"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                {contacts.length === 0
                  ? "New inquiries submitted through the contact form will appear here."
                  : "Try changing your search or department filter."}
              </p>

              {(search || departmentFilter !== "all") && (
                <button
                  onClick={clearFilters}
                  className="mt-4 text-sm font-semibold text-orange-600 transition hover:text-orange-700"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            /* Contact Table */
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-5 py-4 font-semibold">
                      Contact
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Department
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Project
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Details
                    </th>

                    <th className="px-5 py-4 text-center font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredContacts.map((contact) => (
                    <tr
                      key={contact._id}
                      onClick={() => handleView(contact)}
                      className="cursor-pointer border-b border-slate-50 transition hover:bg-orange-50/30"
                    >
                      {/* Contact */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                            <FiUser className="text-lg" />
                          </div>

                          <div className="min-w-0">
                            <p className="max-w-[180px] truncate text-sm font-bold text-slate-800">
                              {contact.name || "Unknown"}
                            </p>

                            <p className="max-w-[180px] truncate text-xs text-slate-400">
                              {contact.email || "No email provided"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Department */}
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                          {contact.department || "Not specified"}
                        </span>
                      </td>

                      {/* Project */}
                      <td className="px-5 py-4">
                        <p className="max-w-[170px] truncate text-sm font-medium text-slate-700">
                          {contact.projectName || "—"}
                        </p>
                      </td>

                      {/* Details */}
                      <td className="px-5 py-4">
                        <p className="max-w-[220px] truncate text-sm text-slate-500">
                          {contact.projectDetail || "—"}
                        </p>
                      </td>

                      {/* Actions */}
                      <td
                        className="px-5 py-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleView(contact)}
                            title="View details"
                            aria-label="View contact details"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-orange-600 transition hover:bg-orange-500 hover:text-white"
                          >
                            <FiEye />
                          </button>

                          <button
                            onClick={() => handleDelete(contact._id)}
                            disabled={deleting === contact._id}
                            title="Delete response"
                            aria-label="Delete contact response"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deleting === contact._id ? (
                              <FiRefreshCw className="animate-spin" />
                            ) : (
                              <FiTrash2 />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Bottom Information */}
          {!loading && !error && contacts.length > 0 && (
            <p className="mt-4 text-xs text-slate-400">
              Showing {filteredContacts.length} of{" "}
              {contacts.length} responses
            </p>
          )}
        </div>
      </motion.section>

      {/* =====================================
          VIEW CONTACT MODAL
      ===================================== */}

      {selectedContact && (
        <ViewContactModal
          data={selectedContact}
          onClose={() => setSelectedContact(null)}
        />
      )}

      {/* =====================================
          FOOTER NOTE
      ===================================== */}

      <div className="flex flex-col items-center justify-center gap-2 pb-2 text-center">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="h-px w-8 bg-orange-300" />
          AETHER SWARM
          <span className="h-px w-8 bg-orange-300" />
        </div>

        <p className="text-xs text-slate-400">
          Contact management • e-Yantra Lab
        </p>
      </div>
    </motion.div>
  );
};

export default ContactResponse;
