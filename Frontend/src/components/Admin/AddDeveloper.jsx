
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiUploadCloud,
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiHash,
  FiTrash2,
  FiEdit2,
  FiPlus,
  FiX,
  FiUsers,
  FiSearch,
  FiRefreshCw,
  FiExternalLink,
  FiBookOpen,
  FiAlertCircle,
} from "react-icons/fi";

import {
  FaGraduationCap,
  FaCode,
} from "react-icons/fa";

import {
  showSuccess,
  showError,
  showInfo,
} from "../../utils/toastUtils.js";

const API_BASE = import.meta.env.VITE_API_BASE;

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

const initialForm = {
  name: "",
  department: "",
  registrationNumber: "",
  instagram: "",
  linkedin: "",
  email: "",
  github: "",
  batch: "",
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const safeExternalUrl = (url) => {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol)
      ? parsed.href
      : null;
  } catch {
    return null;
  }
};

// Reusable form input
const FormField = ({
  label,
  name,
  value,
  onChange,
  icon: Icon,
  placeholder,
  type = "text",
  required = false,
}) => (
  <div>
    <label
      htmlFor={name}
      className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
    >
      {Icon && <Icon className="text-orange-500" />}
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>

    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder || `Enter ${label.toLowerCase()}`}
      required={required}
      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
    />
  </div>
);

const ManageDevelopers = () => {
  const navigate = useNavigate();

  const [developers, setDevelopers] = useState([]);
  const [formData, setFormData] = useState(initialForm);

  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // =========================================
  // FETCH DEVELOPERS
  // =========================================
  const fetchDevelopers = async () => {
    setFetchLoading(true);
    setError("");

    try {
      const { data } = await axios.get(`${API_BASE}/developers`);

      setDevelopers(
        Array.isArray(data.data)
          ? data.data
          : Array.isArray(data)
            ? data
            : []
      );
    } catch (err) {
      console.error("Failed to fetch developers:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load developers. Please try again."
      );

      showError("Failed to fetch developers");
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchDevelopers();
  }, []);

  // =========================================
  // IMAGE PREVIEW
  // =========================================
  useEffect(() => {
    if (!image) return;

    const url = URL.createObjectURL(image);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  // =========================================
  // FORM HANDLERS
  // =========================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(initialForm);
    setImage(null);
    setPreviewUrl(null);
    setEditId(null);
  };

  const handleEdit = (dev) => {
    setEditId(dev._id);

    setFormData({
      name: dev.name || "",
      department: dev.department || "",
      registrationNumber: dev.registrationNumber || "",
      instagram: dev.instagram || "",
      linkedin: dev.linkedin || "",
      email: dev.email || "",
      github: dev.github || "",
      batch: dev.batch || "",
    });

    setImage(null);
    setPreviewUrl(dev.avatar || null);

    document
      .getElementById("developer-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // =========================================
  // DELETE DEVELOPER
  // =========================================
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this developer? This action cannot be undone."
    );

    if (!confirmed) return;

    setDeletingId(id);

    try {
      await axios.delete(
        `${API_BASE}/developers/delete/${id}`,
        { withCredentials: true }
      );

      showSuccess("Developer deleted successfully!");

      if (editId === id) {
        resetForm();
      }

      await fetchDevelopers();
    } catch (err) {
      console.error("Delete developer error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        navigate("/admin-login", { replace: true });
        return;
      }

      showError(
        err.response?.data?.message ||
          "Failed to delete developer."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // =========================================
  // ADD / UPDATE DEVELOPER
  // =========================================
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.department.trim()) {
      return showInfo("Please fill all required fields.");
    }

    setLoading(true);

    try {
      const formDataToSend = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value.trim());
      });

      if (image) {
        formDataToSend.append("avatar", image);
      }

      if (editId) {
        await axios.put(
          `${API_BASE}/developers/update/${editId}`,
          formDataToSend,
          { withCredentials: true }
        );

        showSuccess("Developer updated successfully!");
      } else {
        await axios.post(
          `${API_BASE}/developers/create`,
          formDataToSend,
          { withCredentials: true }
        );

        showSuccess("Developer added successfully!");
      }

      resetForm();
      await fetchDevelopers();

    } catch (err) {
      console.error("Developer form error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        navigate("/admin-login", { replace: true });
        return;
      }

      showError(
        err.response?.data?.message ||
          "Action failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // SEARCH
  // =========================================
  const filteredDevelopers = developers.filter((dev) => {
    const query = search.toLowerCase().trim();

    if (!query) return true;

    return [
      dev.name,
      dev.department,
      dev.batch,
      dev.email,
    ].some((value) =>
      String(value || "").toLowerCase().includes(query)
    );
  });

  const isEditing = Boolean(editId);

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
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-500/20 blur-[90px]" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
              <FaCode />
              Developer Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Manage <span className="text-orange-400">Developers</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 md:text-base">
              Add, update and manage the people behind the e-Yantra
              Lab website.
            </p>
          </div>

          <button
            onClick={() =>
              document
                .getElementById("developer-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
          >
            <FiPlus />
            Add Developer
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
        {[
          {
            label: "Total Developers",
            value: developers.length,
            icon: FiUsers,
            color: "orange",
          },
          {
            label: "Departments",
            value: new Set(
              developers.map((dev) => dev.department).filter(Boolean)
            ).size,
            icon: FaGraduationCap,
            color: "blue",
          },
          {
            label: "Batches Represented",
            value: new Set(
              developers.map((dev) => dev.batch).filter(Boolean)
            ).size,
            icon: FiBookOpen,
            color: "green",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          const colorStyles = {
            orange: "bg-orange-50 text-orange-600",
            blue: "bg-blue-50 text-blue-600",
            green: "bg-emerald-50 text-emerald-600",
          };

          return (
            <div
              key={stat.label}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
                <h3 className="mt-2 text-3xl font-bold text-slate-900">
                  {stat.value}
                </h3>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${colorStyles[stat.color]}`}
              >
                <Icon />
              </div>
            </div>
          );
        })}
      </motion.section>

      {/* =====================================
          DEVELOPER DIRECTORY
      ===================================== */}
      <motion.section
        variants={fadeUp}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Directory
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Developer Records
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage registered developer profiles.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search developers..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10 sm:w-56"
              />
            </div>

            <button
              onClick={fetchDevelopers}
              disabled={fetchLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-orange-300 hover:text-orange-600 disabled:opacity-50"
            >
              <FiRefreshCw className={fetchLoading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </div>

        <div className="p-5 md:p-6">

          {fetchLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-center">
              <FiAlertCircle className="mx-auto text-3xl text-red-500" />

              <p className="mt-3 text-sm font-semibold text-red-700">
                {error}
              </p>

              <button
                onClick={fetchDevelopers}
                className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredDevelopers.length === 0 ? (
            <div className="rounded-xl bg-slate-50 px-5 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-orange-500">
                <FiUsers />
              </div>

              <h3 className="mt-4 font-bold text-slate-800">
                {search ? "No matching developers" : "No developers found"}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {search
                  ? "Try another name, department or batch."
                  : "Add your first developer using the form below."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-4 font-semibold">Developer</th>
                    <th className="px-4 py-4 font-semibold">Department</th>
                    <th className="px-4 py-4 font-semibold">Batch</th>
                    <th className="px-4 py-4 text-center font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredDevelopers.map((dev) => (
                    <tr
                      key={dev._id}
                      className="border-b border-slate-50 transition hover:bg-orange-50/30"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {dev.avatar ? (
                            <img
                              src={dev.avatar}
                              alt={dev.name || "Developer"}
                              className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 font-bold text-orange-600">
                              {getInitials(dev.name)}
                            </div>
                          )}

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-slate-800">
                              {dev.name}
                            </p>
                            <p className="truncate text-xs text-slate-400">
                              {dev.email || "No email provided"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className="text-sm text-slate-600">
                          {dev.department || "—"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                          {dev.batch || "—"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleEdit(dev)}
                            title="Edit developer"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600 transition hover:bg-amber-500 hover:text-white"
                          >
                            <FiEdit2 />
                          </button>

                          <button
                            onClick={() => handleDelete(dev._id)}
                            disabled={deletingId === dev._id}
                            title="Delete developer"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-50"
                          >
                            {deletingId === dev._id ? (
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

          {!fetchLoading && !error && developers.length > 0 && (
            <p className="mt-4 text-xs text-slate-400">
              Showing {filteredDevelopers.length} of {developers.length} developers
            </p>
          )}
        </div>
      </motion.section>

      {/* =====================================
          ADD / EDIT FORM
      ===================================== */}
      <motion.section
        id="developer-form"
        variants={fadeUp}
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 md:p-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Profile Management
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900 md:text-2xl">
              {isEditing ? "Edit Developer" : "Add New Developer"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {isEditing
                ? "Update the developer's information and profile."
                : "Create a new developer profile for the website."}
            </p>
          </div>

          {isEditing && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <FiX />
              Cancel Edit
            </button>
          )}
        </div>

        <form
          onSubmit={onSubmitHandler}
          className="space-y-8 p-5 md:p-7"
        >
          {/* BASIC INFORMATION */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                <FiUser />
              </div>

              <h3 className="font-bold text-slate-800">
                Basic Information
              </h3>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <FormField
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                icon={FiUser}
                required
              />

              <FormField
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                icon={FiHash}
                required
              />

              <FormField
                label="Registration Number"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                icon={FiHash}
              />

              <FormField
                label="Batch"
                name="batch"
                value={formData.batch}
                onChange={handleChange}
                icon={FaGraduationCap}
                placeholder="e.g. 2024-28"
              />
            </div>
          </div>

          <div className="border-t border-slate-100" />

          {/* PROFILE IMAGE */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                <FiUploadCloud />
              </div>

              <h3 className="font-bold text-slate-800">
                Profile Picture
              </h3>
            </div>

            <div className="flex flex-col items-center gap-6 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 sm:flex-row">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Developer preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <FiUser className="text-4xl text-slate-300" />
                )}
              </div>

              <div className="text-center sm:text-left">
                <h4 className="font-semibold text-slate-800">
                  Upload developer avatar
                </h4>

                <p className="mt-1 text-xs text-slate-500">
                  Choose an image to represent this developer.
                </p>

                <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#080f1f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600">
                  <FiUploadCloud />
                  Choose Image

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];

                      if (file) {
                        setImage(file);
                      }

                      e.target.value = "";
                    }}
                  />
                </label>

                {image && (
                  <p className="mt-2 max-w-xs truncate text-xs text-emerald-600">
                    Selected: {image.name}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100" />

          {/* SOCIAL LINKS */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                <FiExternalLink />
              </div>

              <h3 className="font-bold text-slate-800">
                Contact & Social Links
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <FormField
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                icon={FiMail}
                type="email"
              />

              <FormField
                label="GitHub URL"
                name="github"
                value={formData.github}
                onChange={handleChange}
                icon={FiGithub}
                placeholder="https://github.com/username"
              />

              <FormField
                label="LinkedIn URL"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                icon={FiLinkedin}
                placeholder="https://linkedin.com/in/username"
              />

              <FormField
                label="Instagram URL"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                icon={FiInstagram}
                placeholder="https://instagram.com/username"
              />
            </div>
          </div>

          {/* FORM ACTIONS */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                disabled={loading}
                className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <FiRefreshCw className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  {isEditing ? <FiEdit2 /> : <FiPlus />}
                  {isEditing ? "Update Developer" : "Add Developer"}
                </>
              )}
            </button>
          </div>
        </form>
      </motion.section>

      {/* FOOTER NOTE */}
      <div className="flex flex-col items-center justify-center gap-2 pb-2 text-center">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="h-px w-8 bg-orange-300" />
          AETHER SWARM
          <span className="h-px w-8 bg-orange-300" />
        </div>

        <p className="text-xs text-slate-400">
          Developer management • e-Yantra Lab
        </p>
      </div>
    </motion.div>
  );
};

export default ManageDevelopers;
