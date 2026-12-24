
import React, { useCallback, useEffect, useMemo, useState } from "react";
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
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import ViewContactModal from "../models/ViewContact.modal.jsx";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const ContactResponse = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedContact, setSelectedContact] = useState(null);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [deleting, setDeleting] = useState(null);

  const navigate = useNavigate();

  // Fetch contacts
  const fetchContacts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_BASE}/contact`,
        { withCredentials: true }
      );

      setContacts(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      console.error("Failed to fetch contact responses:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        toast.error("Session expired. Please log in again.");
        navigate("/admin-login");
      } else {
        setError("Unable to fetch contact responses. Please try again.");
        toast.error("Failed to fetch contact responses.");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  // Unique departments
  const departments = useMemo(() => {
    return [
      ...new Set(
        contacts
          .map((contact) => contact.department)
          .filter(Boolean)
      ),
    ].sort();
  }, [contacts]);

  // Filter contacts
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
        ]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query));

      const matchesDepartment =
        departmentFilter === "all" ||
        contact.department === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [contacts, search, departmentFilter]);

  // Delete contact response
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this contact response? This action cannot be undone."
      )
    ) {
      return;
    }

    setDeleting(id);

    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE}/contact/delete/${id}`,
        { withCredentials: true }
      );

      setContacts((prev) => prev.filter((contact) => contact._id !== id));

      if (selectedContact?._id === id) {
        setSelectedContact(null);
      }

      toast.success("Response deleted successfully.");
    } catch (err) {
      console.error("Delete contact error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        toast.error("Session expired. Please log in again.");
        navigate("/admin-login");
      } else {
        toast.error("Failed to delete response.");
      }
    } finally {
      setDeleting(null);
    }
  };

  // Open details modal
  const handleView = (contact) => {
    setSelectedContact(contact);
  };

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("all");
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className="min-h-screen -m-2 md:-m-6 bg-gray-50"
    >
      {/* Header */}
      <div className="relative overflow-hidden bg-[#080f1f] px-5 py-8 sm:px-8 sm:py-10">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              Communication Management
            </p>

            <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
              Contact <span className="text-orange-400">Responses.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-400">
              Manage inquiries, review project proposals, and stay connected
              with people reaching out to e-Yantra.
            </p>
          </div>

          <button
            onClick={fetchContacts}
            disabled={loading}
            className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-orange-400 hover:bg-orange-500 disabled:opacity-50"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh Responses
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-7 sm:py-8">

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Responses
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {contacts.length}
                </h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <FiMail size={23} />
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">
              All received inquiries
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Departments
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {departments.length}
                </h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FiBriefcase size={23} />
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">
              Departments represented
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Matching Results
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {filteredContacts.length}
                </h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <FiUsers size={23} />
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">
              Responses matching your filters
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <FiFilter className="text-orange-500" />
            <h3 className="font-bold text-gray-800">
              Search & Filter
            </h3>
          </div>

          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <FiSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, project..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 md:w-56"
            >
              <option value="all">All Departments</option>
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>

            {(search || departmentFilter !== "all") && (
              <button
                onClick={clearFilters}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-500 transition hover:bg-gray-100"
              >
                <FiX />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Contacts Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold text-gray-900">
                Received Inquiries
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                View and manage submitted contact forms.
              </p>
            </div>

            <span className="w-fit rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600">
              {filteredContacts.length} Responses
            </span>
          </div>

          {loading ? (
            <div className="space-y-4 p-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-14 animate-pulse rounded-xl bg-gray-100"
                />
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <FiMail size={36} className="text-red-400" />
              <h3 className="mt-4 font-bold text-gray-800">
                Unable to load responses
              </h3>
              <p className="mt-2 text-sm text-gray-500">{error}</p>
              <button
                onClick={fetchContacts}
                className="mt-5 rounded-xl bg-[#080f1f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
              >
                Try Again
              </button>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                <FiInbox size={30} />
              </div>

              <h3 className="mt-4 font-bold text-gray-800">
                {contacts.length === 0
                  ? "No contact responses yet"
                  : "No matching responses"}
              </h3>

              <p className="mt-2 max-w-sm text-sm text-gray-500">
                {contacts.length === 0
                  ? "New inquiries submitted through the contact form will appear here."
                  : "Try changing your search or department filter."}
              </p>

              {(search || departmentFilter !== "all") && (
                <button
                  onClick={clearFilters}
                  className="mt-4 text-sm font-semibold text-orange-600 hover:text-orange-700"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-[950px] w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Contact</th>
                    <th className="px-5 py-4 font-semibold">Department</th>
                    <th className="px-5 py-4 font-semibold">Project</th>
                    <th className="px-5 py-4 font-semibold">Details</th>
                    <th className="px-5 py-4 text-center font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredContacts.map((contact) => (
                    <tr
                      key={contact._id}
                      onClick={() => handleView(contact)}
                      className="cursor-pointer transition hover:bg-orange-50/40"
                    >
                      {/* Contact */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                            <FiUser size={19} />
                          </div>

                          <div className="min-w-0">
                            <p className="max-w-[180px] truncate font-semibold text-gray-900">
                              {contact.name || "Unknown"}
                            </p>
                            <p className="max-w-[180px] truncate text-xs text-gray-500">
                              {contact.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Department */}
                      <td className="px-5 py-4">
                        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                          {contact.department || "Not specified"}
                        </span>
                      </td>

                      {/* Project */}
                      <td className="px-5 py-4">
                        <p className="max-w-[170px] truncate font-medium text-gray-700">
                          {contact.projectName || "—"}
                        </p>
                      </td>

                      {/* Details */}
                      <td className="px-5 py-4">
                        <p className="max-w-[220px] truncate text-gray-500">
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
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                          >
                            <FiEye size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(contact._id)}
                            disabled={deleting === contact._id}
                            title="Delete response"
                            aria-label="Delete contact response"
                            className="rounded-lg border border-gray-200 p-2 text-red-500 transition hover:border-red-200 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deleting === contact._id ? (
                              <span className="block h-4 w-4 animate-spin rounded-full border-2 border-red-200 border-t-red-500" />
                            ) : (
                              <FiTrash2 size={17} />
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

          {/* Bottom Info */}
          {!loading && filteredContacts.length > 0 && (
            <div className="border-t border-gray-100 bg-gray-50 px-5 py-3">
              <p className="text-xs text-gray-400">
                Showing {filteredContacts.length} of {contacts.length} responses
              </p>
            </div>
          )}
        </div>
      </div>

      {/* View Contact Modal */}
      {selectedContact && (
        <ViewContactModal
          data={selectedContact}
          onClose={() => setSelectedContact(null)}
        />
      )}
    </motion.div>
  );
};

export default ContactResponse;
