
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiType,
  FiFileText,
  FiCalendar,
  FiUploadCloud,
  FiImage,
  FiEye,
  FiEyeOff,
  FiArrowLeft,
  FiSave,
  FiX,
  FiCheckCircle,
  FiInfo,
} from "react-icons/fi";
import { motion } from "framer-motion";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import axios from "axios";
import {
  showSuccess,
  showError,
  showInfo,
} from "../../utils/toastUtils.js";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const AddEvent = () => {
  const navigate = useNavigate();

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [loading, setLoading] = useState(false);

  // Image preview
  useEffect(() => {
    if (!image) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(image);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  // Initialize Quill editor
  useEffect(() => {
    if (!editorRef.current || quillRef.current) return;

    const quill = new Quill(editorRef.current, {
      theme: "snow",
      placeholder: "Write a detailed description of your event...",
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline"],
          ["link"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["clean"],
        ],
      },
    });

    quillRef.current = quill;

    const handleTextChange = () => {
      setDescription(quill.root.innerHTML.trim());
    };

    quill.on("text-change", handleTextChange);

    return () => {
      quill.off("text-change", handleTextChange);
      quillRef.current = null;
    };
  }, []);

  // Reset form
  const resetForm = () => {
    setTitle("");
    setSubTitle("");
    setDate("");
    setImage(null);
    setDescription("");
    setIsPublished(false);

    if (quillRef.current) {
      quillRef.current.setText("");
    }
  };

  // Image selection
  const handleImageChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      showError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      showError("Image size should not exceed 10MB.");
      e.target.value = "";
      return;
    }

    setImage(selectedFile);
  };

  // Submit event
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!description || description === "<p><br></p>") {
      showInfo("Please add an event description.");
      return;
    }

    if (!image) {
      showInfo("Please upload an event thumbnail.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subTitle", subTitle);
    formData.append("date", date);
    formData.append("description", description);
    formData.append("isPublished", isPublished);
    formData.append("image", image);

    try {
      await axios.post(
        `${import.meta.env.VITE_API_BASE}/events/create`,
        formData,
        { withCredentials: true }
      );

      showSuccess("Event created successfully!");
      resetForm();
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("User");
        showError("Session expired. Please log in again.");
        navigate("/admin-login");
      } else {
        console.error("Error creating event:", error);
        showError(
          error.response?.data?.message ||
            "Failed to create event. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dark Header */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[#080f1f] px-5 py-10 sm:px-8 lg:px-10">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <button
            type="button"
            onClick={() => navigate("/admin/events")}
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-orange-400"
          >
            <FiArrowLeft />
            Back to Events
          </button>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                Event Management
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Create New <span className="text-orange-500">Event.</span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Add an event to the GEC Kishanganj e-Yantra website.
              Provide the event details, upload a thumbnail, and
              publish it when you're ready.
            </p>
          </motion.div>

          <div className="mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-orange-500 to-orange-300" />
        </div>
      </div>

      {/* Light Form Area */}
      <div className="px-4 py-8 sm:px-8 lg:px-10 lg:py-12">
        <motion.form
          initial="hidden"
          animate="show"
          variants={fadeUp}
          onSubmit={onSubmitHandler}
          className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg shadow-gray-200/60"
        >
          {/* Form Heading */}
          <div className="flex flex-col gap-3 border-b border-gray-200 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Event Information
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Fields marked with * are required.
              </p>
            </div>

            <div
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold ${
                isPublished
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              {isPublished ? <FiEye /> : <FiEyeOff />}
              {isPublished ? "Will be published" : "Draft mode"}
            </div>
          </div>

          <div className="space-y-9 p-6 sm:p-8">
            {/* Basic Details */}
            <section>
              <SectionHeading
                number="01"
                title="Basic Details"
                description="Give your event a title, tagline and date."
              />

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <FormField label="Event Title" icon={<FiType />} required>
                  <input
                    type="text"
                    placeholder="e.g. Annual Robo-Wars"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    maxLength={150}
                    className="form-input"
                  />
                </FormField>

                <FormField
                  label="Event Sub-title"
                  icon={<FiFileText />}
                  required
                >
                  <input
                    type="text"
                    placeholder="A short, catchy tagline"
                    value={subTitle}
                    onChange={(e) => setSubTitle(e.target.value)}
                    required
                    maxLength={250}
                    className="form-input"
                  />
                </FormField>

                <FormField label="Event Date" icon={<FiCalendar />} required>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="form-input"
                  />
                </FormField>
              </div>
            </section>

            <Divider />

            {/* Thumbnail */}
            <section>
              <SectionHeading
                number="02"
                title="Event Thumbnail"
                description="Upload an image to represent your event."
              />

              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <label
                    htmlFor="event-image"
                    className={`group flex min-h-[250px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
                      previewUrl
                        ? "border-orange-300 bg-orange-50"
                        : "border-gray-300 bg-gray-50 hover:border-orange-400 hover:bg-orange-50/50"
                    }`}
                  >
                    {previewUrl ? (
                      <div className="w-full">
                        <img
                          src={previewUrl}
                          alt="Event thumbnail preview"
                          className="mx-auto max-h-56 w-full rounded-xl object-cover"
                        />
                        <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-orange-600">
                          <FiUploadCloud />
                          Change thumbnail
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl text-orange-600 transition group-hover:scale-110">
                          <FiUploadCloud />
                        </div>
                        <p className="font-semibold text-gray-800">
                          Click to upload image
                        </p>
                        <p className="mt-2 text-xs text-gray-500">
                          PNG, JPG, JPEG or GIF
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Maximum file size: 10MB
                        </p>
                      </>
                    )}

                    <input
                      id="event-image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>

                  {image && (
                    <button
                      type="button"
                      onClick={() => setImage(null)}
                      className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-red-500 transition hover:text-red-700"
                    >
                      <FiX />
                      Remove selected image
                    </button>
                  )}
                </div>

                <div className="flex flex-col justify-center rounded-2xl border border-gray-200 bg-gray-50 p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <FiImage size={19} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-800">
                        Thumbnail Guidelines
                      </h3>
                      <p className="text-xs text-gray-500">
                        Tips for a good event image
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-gray-600">
                    {[
                      "Use a high-quality, clear image.",
                      "Prefer landscape orientation.",
                      "Keep important text and subjects visible.",
                      "Avoid blurry or excessively compressed images.",
                    ].map((item) => (
                      <li key={item} className="flex gap-3">
                        <FiCheckCircle className="mt-0.5 shrink-0 text-orange-500" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {image && (
                    <div className="mt-6 rounded-xl border border-gray-200 bg-white p-3">
                      <p className="truncate text-sm font-medium text-gray-800">
                        {image.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {(image.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            <Divider />

            {/* Description */}
            <section>
              <SectionHeading
                number="03"
                title="Event Description"
                description="Describe the event, activities and important information."
              />

              <div className="quill-light mt-6 overflow-hidden rounded-xl border border-gray-300 bg-white">
                <div ref={editorRef} className="event-quill-editor" />
              </div>

              <div className="mt-3 flex items-start gap-2 text-xs text-gray-500">
                <FiInfo className="mt-0.5 shrink-0 text-orange-500" />
                <p>
                  Use headings, formatting and bullet points to make
                  the event description easy to read.
                </p>
              </div>
            </section>

            <Divider />

            {/* Publishing */}
            <section>
              <SectionHeading
                number="04"
                title="Publishing Settings"
                description="Choose whether the event should be visible on the website."
              />

              <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      isPublished
                        ? "bg-green-100 text-green-600"
                        : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    {isPublished ? <FiEye size={22} /> : <FiEyeOff size={22} />}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      {isPublished ? "Publish Event" : "Save as Draft"}
                    </h3>
                    <p className="mt-1 max-w-md text-sm leading-5 text-gray-500">
                      {isPublished
                        ? "This event will be marked as published and can be displayed on the public website."
                        : "This event will be saved without being published. You can publish it later."}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isPublished}
                  onClick={() => setIsPublished((prev) => !prev)}
                  className={`relative h-8 w-14 shrink-0 rounded-full transition ${
                    isPublished ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                      isPublished ? "left-7" : "left-1"
                    }`}
                  />
                </button>
              </div>
            </section>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-200 bg-gray-50 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-xs text-gray-500">
              Review all details before saving your event.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={resetForm}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-400 hover:bg-gray-100 disabled:opacity-50"
              >
                <FiX />
                Reset Form
              </button>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:from-orange-400 hover:to-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving Event...
                  </>
                ) : (
                  <>
                    <FiSave />
                    Save Event
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.form>
      </div>

      {/* Quill Light Theme */}
      <style>{`
        .quill-light .ql-toolbar.ql-snow {
          border: none;
          border-bottom: 1px solid #e5e7eb;
          background: #f9fafb;
          padding: 12px;
        }

        .quill-light .ql-container.ql-snow {
          border: none;
          font-family: inherit;
          font-size: 14px;
        }

        .quill-light .ql-editor {
          min-height: 260px;
          color: #374151;
          line-height: 1.8;
        }

        .quill-light .ql-editor.ql-blank::before {
          color: #9ca3af;
          font-style: normal;
        }

        .quill-light .ql-snow .ql-stroke {
          stroke: #6b7280;
        }

        .quill-light .ql-snow .ql-fill {
          fill: #6b7280;
        }

        .quill-light .ql-snow .ql-picker {
          color: #4b5563;
        }

        .quill-light .ql-snow .ql-picker-options {
          background: white;
          border-color: #e5e7eb;
        }

        .quill-light .ql-snow .ql-picker-item {
          color: #374151;
        }

        .quill-light .ql-snow button:hover .ql-stroke,
        .quill-light .ql-snow button.ql-active .ql-stroke {
          stroke: #f97316;
        }

        .quill-light .ql-snow button:hover .ql-fill,
        .quill-light .ql-snow button.ql-active .ql-fill {
          fill: #f97316;
        }

        .quill-light .ql-snow .ql-picker-label:hover,
        .quill-light .ql-snow .ql-picker-label.ql-active {
          color: #f97316;
        }
      `}</style>
    </div>
  );
};

const SectionHeading = ({ number, title, description }) => (
  <div className="flex items-start gap-4">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-200 bg-orange-50 text-xs font-extrabold text-orange-600">
      {number}
    </div>
    <div>
      <h3 className="text-base font-bold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  </div>
);

const FormField = ({ label, icon, required, children }) => (
  <div>
    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
      <span className="text-orange-500">{icon}</span>
      {label}
      {required && <span className="text-orange-500">*</span>}
    </label>
    {children}
  </div>
);

const Divider = () => <div className="h-px w-full bg-gray-200" />;

export default AddEvent;
