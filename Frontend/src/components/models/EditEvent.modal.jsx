
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  FiCalendar,
  FiFileText,
  FiType,
  FiUploadCloud,
  FiX,
  FiImage,
  FiCheckCircle,
} from "react-icons/fi";
import Quill from "quill";
import { showSuccess, showError } from "../../utils/toastUtils.js";
import "quill/dist/quill.snow.css";
import { motion, AnimatePresence } from "framer-motion";

const EditEventModal = ({ event, onClose, onSave }) => {
  const [title, setTitle] = useState(event?.title || "");
  const [subTitle, setSubTitle] = useState(event?.subTitle || "");
  const [date, setDate] = useState(
    event?.date ? event.date.split("T")[0] : ""
  );
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(event?.image || "");
  const [description, setDescription] = useState(event?.description || "");
  const [isPublished, setIsPublished] = useState(
    event?.isPublished || false
  );
  const [loading, setLoading] = useState(false);

  const editorRef = useRef(null);
  const quillInstance = useRef(null);

  // Initialize Quill editor
  useEffect(() => {
    if (!editorRef.current || quillInstance.current) return;

    const quill = new Quill(editorRef.current, {
      theme: "snow",
      placeholder: "Write event details here...",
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

    quillInstance.current = quill;
    quill.root.innerHTML = description || "";

    quill.on("text-change", () => {
      setDescription(quill.root.innerHTML);
    });

    return () => {
      quillInstance.current = null;
    };
    // Initialize once for this modal instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Image preview
  useEffect(() => {
    if (!image) return;

    const objectUrl = URL.createObjectURL(image);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  // Escape key and background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !loading) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, loading]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showError("Image size must be less than 10 MB.");
      e.target.value = "";
      return;
    }

    setImage(file);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const currentDescription =
      quillInstance.current?.root.innerHTML || description;

    const plainDescription =
      quillInstance.current?.getText().trim() || "";

    if (!title.trim() || !subTitle.trim() || !date || !plainDescription) {
      showError("Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      let imageUrl = event?.image || "";

      // Upload new image if selected
      if (image) {
        const formData = new FormData();
        formData.append("file", image);
        formData.append("upload_preset", "event_uploads");

        const uploadRes = await axios.post(
          "https://api.cloudinary.com/v1_1/dtdsntsd1/image/upload",
          formData
        );

        imageUrl = uploadRes.data.secure_url;
      }

      const payload = {
        title: title.trim(),
        subTitle: subTitle.trim(),
        description: currentDescription,
        image: imageUrl,
        date,
        isPublished,
      };

      const { data } = await axios.put(
        `${import.meta.env.VITE_API_BASE}/events/update/${event._id}`,
        payload,
        { withCredentials: true }
      );

      showSuccess("Event updated successfully!");

      // Update parent list without reloading the page
      onSave(data.data || payload);
      onClose();
    } catch (error) {
      console.error("Error updating event:", error);

      if (error.response?.status === 401) {
        showError("Your session has expired. Please login again.");
      } else {
        showError(
          error.response?.data?.message || "Failed to update event."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key="edit-event-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => !loading && onClose()}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080f1f]/70 p-3 backdrop-blur-sm sm:p-6"
      >
        <motion.div
          key="edit-event-modal"
          initial={{ opacity: 0, scale: 0.96, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 25 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-gray-50 shadow-2xl"
        >
          {/* Header */}
          <div className="relative shrink-0 overflow-hidden bg-[#080f1f] px-5 py-5 sm:px-7">
            <div className="absolute -right-12 -top-20 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative flex items-center justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                  Event Management
                </p>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Edit <span className="text-orange-400">Event</span>
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Update your event information and publishing status.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                aria-label="Close modal"
                className="rounded-xl border border-white/10 bg-white/10 p-2.5 text-white transition hover:border-orange-400 hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiX size={21} />
              </button>
            </div>
          </div>

          {/* Form Content */}
          <form
            onSubmit={handleUpdate}
            className="min-h-0 flex-1 space-y-7 overflow-y-auto p-5 sm:p-7"
          >
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
              {/* Left - Event Information */}
              <div className="space-y-5">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <FiType className="text-orange-500" />
                    Event Title <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter event title"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <FiFileText className="text-orange-500" />
                    Event Subtitle <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    value={subTitle}
                    onChange={(e) => setSubTitle(e.target.value)}
                    placeholder="Enter event subtitle"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <FiCalendar className="text-orange-500" />
                    Event Date <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                {/* Publishing Status */}
                <div className="rounded-xl border border-gray-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        Publishing Status
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {isPublished
                          ? "This event is visible to visitors."
                          : "This event is saved as a draft."}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={isPublished}
                      onClick={() => setIsPublished((prev) => !prev)}
                      className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                        isPublished ? "bg-orange-500" : "bg-gray-300"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                          isPublished ? "left-6" : "left-1"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-xs font-medium">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isPublished ? "bg-green-500" : "bg-amber-500"
                      }`}
                    />
                    <span className={isPublished ? "text-green-600" : "text-amber-600"}>
                      {isPublished ? "Published" : "Draft"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right - Image Upload */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <FiImage className="text-orange-500" />
                  Event Cover Image
                </label>

                <label
                  htmlFor="edit-event-image"
                  className="group flex min-h-[260px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-gray-300 bg-white transition hover:border-orange-400 hover:bg-orange-50/30"
                >
                  {previewUrl ? (
                    <div className="relative h-[260px] w-full">
                      <img
                        src={previewUrl}
                        alt="Event preview"
                        className="h-full w-full object-contain"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/40">
                        <span className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gray-800 opacity-0 shadow transition group-hover:opacity-100">
                          Change Image
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                        <FiUploadCloud size={32} />
                      </div>
                      <p className="mt-4 text-sm font-semibold text-gray-700">
                        Click to upload an image
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        PNG, JPG, JPEG or WEBP (Max 10 MB)
                      </p>
                    </div>
                  )}
                </label>

                <input
                  id="edit-event-image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />

                <p className="mt-3 text-xs text-gray-400">
                  Leave unchanged to keep the existing event image.
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                <FiFileText className="text-orange-500" />
                Event Description <span className="text-red-500">*</span>
              </label>

              <div className="edit-event-quill overflow-hidden rounded-xl border border-gray-200 bg-white transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
                <div ref={editorRef} className="min-h-[240px]" />
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-gray-400">
                <span className="text-red-500">*</span> Required fields
              </p>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <FiCheckCircle size={17} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EditEventModal;
