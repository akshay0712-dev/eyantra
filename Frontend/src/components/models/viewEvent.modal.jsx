
import React, { useEffect, useState } from "react";
import { FiCalendar, FiUser, FiX, FiClock, FiRefreshCw } from "react-icons/fi";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const EventModal = ({ id, onClose }) => {
  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;

    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      setEventData(null);

      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE}/events/view/${id}`
        );

        if (isMounted) {
          setEventData(res.data.data || res.data);
        }
      } catch (err) {
        console.error("Error fetching event:", err);

        if (isMounted) {
          setError("Unable to load event details. Please try again.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchEvent();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Close modal with Escape key
  useEffect(() => {
    if (!id) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [id, onClose]);

  if (!id) return null;

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        key="event-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080f1f]/70 p-3 backdrop-blur-sm sm:p-6"
      >
        <motion.div
          key="event-modal"
          initial={{ opacity: 0, scale: 0.96, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 25 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-gray-50 shadow-2xl"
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
                  Event <span className="text-orange-400">Details</span>
                </h2>
              </div>

              <button
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-xl border border-white/10 bg-white/10 p-2.5 text-white transition hover:border-orange-400 hover:bg-orange-500"
              >
                <FiX size={21} />
              </button>
            </div>
          </div>

          {/* Modal Content */}
          <div className="min-h-0 flex-1 overflow-y-auto">
            {/* Loading */}
            {loading && (
              <div className="flex min-h-[400px] flex-col items-center justify-center gap-5 p-8">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-orange-500" />
                <div className="text-center">
                  <p className="font-semibold text-gray-800">
                    Loading event details
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Please wait a moment...
                  </p>
                </div>
              </div>
            )}

            {/* Error */}
            {!loading && (error || !eventData) && (
              <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                  <FiRefreshCw size={28} />
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  Event unavailable
                </h3>

                <p className="mt-2 max-w-sm text-sm text-gray-500">
                  {error || "The requested event could not be found."}
                </p>

                <button
                  onClick={onClose}
                  className="mt-6 rounded-xl bg-[#080f1f] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                  Close
                </button>
              </div>
            )}

            {/* Event Details */}
            {!loading && eventData && (
              <div>
                {/* Event Image */}
                {eventData.image && (
                  <div className="flex max-h-[420px] min-h-[180px] items-center justify-center overflow-hidden bg-[#080f1f]">
                    <img
                      src={eventData.image}
                      alt={eventData.title || "Event"}
                      className="max-h-[420px] w-full object-contain"
                    />
                  </div>
                )}

                <div className="p-5 sm:p-8">
                  {/* Title */}
                  <div className="mb-6">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                      Event Information
                    </div>

                    <h1 className="text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
                      {eventData.title}
                    </h1>

                    {eventData.subTitle && (
                      <p className="mt-2 text-base leading-relaxed text-gray-500 sm:text-lg">
                        {eventData.subTitle}
                      </p>
                    )}
                  </div>

                  {/* Event Metadata */}
                  <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                        <FiCalendar size={21} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-400">
                          Event Date
                        </p>
                        <p className="mt-1 text-sm font-semibold text-gray-800">
                          {formatDate(eventData.date)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <FiUser size={21} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-400">
                          Created By
                        </p>
                        <p className="mt-1 truncate text-sm font-semibold text-gray-800">
                          {eventData.createdBy?.name || "Administrator"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="h-6 w-1 rounded-full bg-orange-500" />
                      <h3 className="text-lg font-bold text-gray-900">
                        About This Event
                      </h3>
                    </div>

                    <div
                      className="event-description prose prose-sm max-w-none break-words leading-7 text-gray-600 sm:prose-base"
                      dangerouslySetInnerHTML={{
                        __html: (eventData.description || "")
                          .replace(/&lt;/g, "<")
                          .replace(/&gt;/g, ">"),
                      }}
                    />
                  </div>

                  {/* Timestamps */}
                  <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <FiClock className="text-orange-500" size={15} />
                      <span>
                        Created: {formatDate(eventData.createdAt)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <FiClock className="text-orange-500" size={15} />
                      <span>
                        Last Updated: {formatDate(eventData.updatedAt)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          {!loading && eventData && (
            <div className="shrink-0 border-t border-gray-200 bg-white px-5 py-4 sm:px-8">
              <div className="flex justify-end">
                <button
                  onClick={onClose}
                  className="rounded-xl bg-[#080f1f] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                  Close Details
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EventModal;
