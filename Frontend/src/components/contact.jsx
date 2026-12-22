
import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { showSuccess, showError } from "../utils/toastUtils.js";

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
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const initialFormData = {
  name: "",
  email: "",
  department: "",
  projectName: "",
  projectDetail: "",
};

const contactPoints = [
  {
    icon: "📍",
    title: "Our Institution",
    detail: "Government Engineering College, Kishanganj",
  },
  {
    icon: "🤖",
    title: "e-Yantra Lab",
    detail: "Robotics, innovation and project-based learning",
  },
  {
    icon: "💡",
    title: "Project Enquiries",
    detail: "Share your ideas, project proposals and collaboration interests.",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (message) {
      setMessage("");
      setMessageType("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE}/contact/create`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        const successMessage = "Your enquiry has been submitted successfully!";

        setMessage(successMessage);
        setMessageType("success");
        showSuccess("Contact form submitted!");

        setFormData({ ...initialFormData });
      } else {
        throw new Error(
          response.data.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Submission failed! Please try again.";

      setMessage(errorMessage);
      setMessageType("error");
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 px-6 py-20 text-white">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative mx-auto max-w-4xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="mb-5 inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold tracking-wider text-orange-400"
          >
            E-YANTRA LAB · GEC KISHANGANJ
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl"
          >
            Let's Start a{" "}
            <span className="text-orange-500">Conversation</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Have a project idea, technical question, or collaboration proposal?
            We'd love to hear from you. Get in touch with the e-Yantra Lab at
            Government Engineering College, Kishanganj.
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left Information Panel */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col"
          >
            <motion.div variants={fadeUp}>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Get in Touch
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                We'd Love to Hear From You
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Whether you're interested in robotics, want to discuss a
                project, or have questions about the lab, use the enquiry form
                to share your details with us.
              </p>
            </motion.div>

            <div className="mt-9 space-y-4">
              {contactPoints.map((point) => (
                <motion.div
                  variants={fadeUp}
                  key={point.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-orange-200 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                    {point.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {point.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Links */}
            <motion.div
              variants={fadeUp}
              className="mt-8 rounded-2xl bg-slate-900 p-7 text-white"
            >
              <h3 className="text-xl font-bold">
                Explore Our Lab
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Discover our facilities, ongoing projects, and the work being
                carried out by students.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/facilities"
                  className="rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold transition hover:bg-orange-600"
                >
                  Lab Facilities
                </Link>

                <Link
                  to="/onGoingProjects"
                  className="rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold transition hover:border-orange-400 hover:bg-white/5"
                >
                  Our Projects
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9"
          >
            <div className="mb-8">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Project Enquiry
              </span>

              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Send Us a Message
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Fill in the details below and submit your enquiry.
              </p>
            </div>

            {message && (
              <div
                role="alert"
                aria-live="polite"
                className={`mb-6 rounded-xl border p-4 text-sm font-medium ${
                  messageType === "success"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name and Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full Name <span className="text-orange-500">*</span>
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    disabled={loading}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address <span className="text-orange-500">*</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                    disabled={loading}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Department */}
              <div>
                <label htmlFor="department" className={labelClass}>
                  Department <span className="text-orange-500">*</span>
                </label>

                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select your department
                  </option>
                  <option value="Computer Science and Engineering">
                    Computer Science and Engineering
                  </option>
                  <option value="CSE (AI/ML)">CSE (AI/ML)</option>
                  <option value="Electronics and Communication Engineering">
                    Electronics and Communication Engineering
                  </option>
                  <option value="Electrical Engineering">
                    Electrical Engineering
                  </option>
                  <option value="Mechanical Engineering">
                    Mechanical Engineering
                  </option>
                  <option value="Civil Engineering">
                    Civil Engineering
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Project Name */}
              <div>
                <label htmlFor="projectName" className={labelClass}>
                  Project / Enquiry Title{" "}
                  <span className="text-orange-500">*</span>
                </label>

                <input
                  id="projectName"
                  type="text"
                  name="projectName"
                  value={formData.projectName}
                  onChange={handleChange}
                  placeholder="Enter your project or enquiry title"
                  maxLength={150}
                  required
                  disabled={loading}
                  className={inputClass}
                />
              </div>

              {/* Project Details */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="projectDetail" className={labelClass}>
                    Message / Project Details{" "}
                    <span className="text-orange-500">*</span>
                  </label>

                  <span className="text-xs text-slate-400">
                    {formData.projectDetail.length}/1000
                  </span>
                </div>

                <textarea
                  id="projectDetail"
                  name="projectDetail"
                  value={formData.projectDetail}
                  onChange={handleChange}
                  placeholder="Tell us about your idea, project, question or enquiry..."
                  maxLength={1000}
                  required
                  rows={5}
                  disabled={loading}
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-6 py-4 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Submitting Your Enquiry...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                Please ensure your contact details are correct before
                submitting.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-slate-200 bg-white px-6 py-12 text-center">
        <h3 className="text-xl font-bold text-slate-900">
          Innovation Begins With a Conversation.
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          e-Yantra Lab · Government Engineering College, Kishanganj
        </p>
      </section>
    </div>
  );
};

export default Contact;
