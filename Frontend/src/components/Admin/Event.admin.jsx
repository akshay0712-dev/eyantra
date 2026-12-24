
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import EditEventModal from "../models/EditEvent.modal.jsx";
import EventModal from "../models/viewEvent.modal.jsx";
import {
  FaTrashAlt,
  FaEdit,
  FaEye,
  FaPlus,
} from "react-icons/fa";
import {
  FiCalendar,
  FiSearch,
  FiRefreshCw,
  FiFilter,
  FiArrowUpRight,
  FiImage,
  FiCheckCircle,
  FiClock,
  FiPlus,
  FiX,
  FiAlertCircle,
} from "react-icons/fi";
import { motion } from "framer-motion";
import {
  showSuccess,
  showError,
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

const EventList = () => {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [publishing, setPublishing] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // =========================================
  // FETCH ADMIN EVENTS
  // =========================================
  const fetchAdminEvents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.get(
        `${API_BASE}/events/admin`,
        { withCredentials: true }
      );

      setEvents(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      console.error("Fetch events error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        showError("Session expired. Please log in again.");
        navigate("/admin-login", { replace: true });
      } else {
        setError(
          err.response?.data?.message ||
          "Unable to load events. Please try again."
        );
        showError("Failed to load events.");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchAdminEvents();
  }, [fetchAdminEvents]);

  // =========================================
  // PUBLISH EVENT
  // =========================================
  const handlePublish = async (eventId) => {
    try {
      setPublishing(eventId);

      await axios.put(
        `${API_BASE}/events/update/${eventId}`,
        { isPublished: true },
        { withCredentials: true }
      );

      setEvents((prev) =>
        prev.map((event) =>
          event._id === eventId
            ? { ...event, isPublished: true }
            : event
        )
      );

      showSuccess("Event published successfully!");
    } catch (err) {
      console.error("Publish event error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        showError("Session expired. Please log in again.");
        navigate("/admin-login", { replace: true });
      } else {
        showError(
          err.response?.data?.message ||
          "Failed to publish event."
        );
      }
    } finally {
      setPublishing(null);
    }
  };

  // =========================================
  // DELETE EVENT
  // =========================================
  const handleDelete = async (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    try {
      setDeleting(eventId);

      await axios.delete(
        `${API_BASE}/events/delete/${eventId}`,
        { withCredentials: true }
      );

      setEvents((prev) =>
        prev.filter((event) => event._id !== eventId)
      );

      showSuccess("Event deleted successfully!");
    } catch (err) {
      console.error("Delete event error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("User");
        showError("Session expired. Please log in again.");
        navigate("/admin-login", { replace: true });
      } else {
        showError(
          err.response?.data?.message ||
          "Failed to delete event."
        );
      }
    } finally {
      setDeleting(null);
    }
  };

  // =========================================
  // EDIT / VIEW HANDLERS
  // =========================================
  const handleEdit = (event) => {
    setEditingEvent(event);
  };

  const handleViewEvent = (id) => {
    setSelectedEventId(id);
  };

  // Supports both onSave(event) and onSave(id, updatedData)
  const handleSaveEvent = (idOrEvent, updatedData) => {
    const updatedEvent =
      typeof idOrEvent === "object" && idOrEvent !== null
        ? idOrEvent
        : { ...updatedData, _id: idOrEvent };

    const eventId = updatedEvent._id || editingEvent?._id;

    if (!eventId) return;

    setEvents((prev) =>
      prev.map((event) =>
        event._id === eventId
          ? { ...event, ...updatedEvent }
          : event
      )
    );

    setEditingEvent(null);
  };

  // =========================================
  // SEARCH & FILTER
  // =========================================
  const filteredEvents = events.filter((event) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      String(event.title || "").toLowerCase().includes(query) ||
      String(event.subTitle || "").toLowerCase().includes(query);

    const matchesFilter =
      filter === "all" ||
      (filter === "published" && event.isPublished) ||
      (filter === "draft" && !event.isPublished);

    return matchesSearch && matchesFilter;
  });

  const publishedCount = events.filter(
    (event) => event.isPublished
  ).length;

  const draftCount = events.length - publishedCount;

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
        {/* Grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />

        {/* Decorative glow */}
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-500/20 blur-[90px]" />
        <div className="absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-blue-500/10 blur-[90px]" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
              <FiCalendar />
              Event Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
              Manage <span className="text-orange-400">Events</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 md:text-base">
              Create, publish and manage events for the GEC Kishanganj
              e-Yantra Lab website.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/addEvent")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600"
          >
            <FiPlus />
            Add New Event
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
        <StatCard
          title="Total Events"
          value={events.length}
          icon={FiCalendar}
          color="orange"
          description="All created events"
        />

        <StatCard
          title="Published Events"
          value={publishedCount}
          icon={FiCheckCircle}
          color="green"
          description="Visible on the website"
        />

        <StatCard
          title="Draft Events"
          value={draftCount}
          icon={FiClock}
          color="amber"
          description="Not published yet"
        />
      </motion.section>

      {/* =====================================
          EVENT DIRECTORY
      ===================================== */}
      <motion.section
        variants={fadeUp}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        {/* Directory Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Directory
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Event Collection
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Browse, search and manage your created events.
            </p>
          </div>

          <button
            onClick={fetchAdminEvents}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-orange-300 hover:text-orange-600 disabled:opacity-50"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Search & Filters */}
        <div className="border-b border-slate-100 px-5 py-5 md:px-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by event title or subtitle..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
              />
            </div>

            <div className="relative sm:w-52">
              <FiFilter className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm font-medium text-slate-700 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
              >
                <option value="all">All Events</option>
                <option value="published">Published</option>
                <option value="draft">Drafts</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Showing{" "}
              <strong className="text-slate-800">
                {filteredEvents.length}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800">
                {events.length}
              </strong>{" "}
              events
            </span>

            {(search || filter !== "all") && (
              <button
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
                className="inline-flex items-center gap-1 font-semibold text-orange-600 transition hover:text-orange-700"
              >
                <FiX />
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* =====================================
            EVENT CONTENT
        ===================================== */}
        <div className="p-5 md:p-6">
          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="h-44 animate-pulse bg-slate-100" />

                  <div className="space-y-3 p-5">
                    <div className="h-5 w-3/4 animate-pulse rounded bg-slate-100" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
                    <div className="h-9 animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-center">
              <FiAlertCircle className="mx-auto text-3xl text-red-500" />

              <p className="mt-3 text-sm font-semibold text-red-700">
                {error}
              </p>

              <button
                onClick={fetchAdminEvents}
                className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="rounded-xl bg-slate-50 px-5 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-orange-500">
                <FiCalendar />
              </div>

              <h3 className="mt-4 font-bold text-slate-800">
                {events.length === 0
                  ? "No Events Created Yet"
                  : "No Matching Events"}
              </h3>

              <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                {events.length === 0
                  ? "Start by creating your first event for the e-Yantra website."
                  : "Try changing your search term or selected filter."}
              </p>

              {events.length === 0 && (
                <button
                  onClick={() => navigate("/admin/addEvent")}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  <FiPlus />
                  Create First Event
                </button>
              )}
            </div>
          ) : (
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredEvents.map((event) => (
                <motion.article
                  key={event._id}
                  variants={fadeUp}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/70"
                >
                  {/* Event Image */}
                  <div
                    onClick={() => handleViewEvent(event._id)}
                    className="relative h-48 cursor-pointer overflow-hidden bg-slate-100"
                  >
                    {event.image ? (
                      <img
                        src={event.image}
                        alt={event.title || "Event"}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl text-slate-300">
                        <FiImage />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70" />

                    <span
                      className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm ${
                        event.isPublished
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          event.isPublished
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                        }`}
                      />
                      {event.isPublished ? "Published" : "Draft"}
                    </span>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <span className="text-xs font-medium">
                        <FiCalendar className="mr-1 inline" />
                        {event.date
                          ? new Date(event.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "Date not available"}
                      </span>

                      <span className="flex items-center gap-1 text-xs font-semibold opacity-0 transition group-hover:opacity-100">
                        View <FiArrowUpRight />
                      </span>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="p-5">
                    <h3 className="line-clamp-1 text-lg font-bold text-slate-900">
                      {event.title || "Untitled Event"}
                    </h3>

                    <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                      {event.subTitle || "No subtitle provided."}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      {!event.isPublished ? (
                        <button
                          onClick={() => handlePublish(event._id)}
                          disabled={publishing === event._id}
                          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-3 py-2 text-xs font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {publishing === event._id ? (
                            <>
                              <FiRefreshCw className="animate-spin" />
                              Publishing...
                            </>
                          ) : (
                            <>
                              <FiCheckCircle />
                              Publish
                            </>
                          )}
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-emerald-600">
                          <FiCheckCircle className="mr-1 inline" />
                          Live on website
                        </span>
                      )}

                      <div className="flex items-center gap-2">
                        <ActionButton
                          title="Edit Event"
                          color="amber"
                          onClick={() => handleEdit(event)}
                          icon={<FaEdit />}
                        />

                        <ActionButton
                          title="View Event"
                          color="blue"
                          onClick={() => handleViewEvent(event._id)}
                          icon={<FaEye />}
                        />

                        <ActionButton
                          title="Delete Event"
                          color="red"
                          disabled={
                            deleting === event._id || !event.isPublished
                          }
                          onClick={() => handleDelete(event._id)}
                          icon={
                            deleting === event._id ? (
                              <FiRefreshCw className="animate-spin" />
                            ) : (
                              <FaTrashAlt />
                            )
                          }
                        />
                      </div>
                    </div>

                    {!event.isPublished && (
                      <p className="mt-3 text-[11px] text-slate-400">
                        Publish this event to enable deletion from this card.
                      </p>
                    )}
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}

          {!loading && !error && events.length > 0 && (
            <p className="mt-5 text-xs text-slate-400">
              Showing {filteredEvents.length} of {events.length} events
            </p>
          )}
        </div>
      </motion.section>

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
          Event management • e-Yantra Lab
        </p>
      </div>

      {/* Mobile Add Button */}
      <button
        onClick={() => navigate("/admin/addEvent")}
        className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-xl text-white shadow-xl shadow-orange-500/30 transition hover:scale-105 hover:bg-orange-600 sm:hidden"
        title="Add Event"
        aria-label="Add Event"
      >
        <FaPlus />
      </button>

      {/* =====================================
          EDIT EVENT MODAL
      ===================================== */}
      {editingEvent && (
        <EditEventModal
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
          onSave={handleSaveEvent}
        />
      )}

      {/* =====================================
          VIEW EVENT MODAL
      ===================================== */}
      {selectedEventId && (
        <EventModal
          id={selectedEventId}
          onClose={() => setSelectedEventId(null)}
        />
      )}
    </motion.div>
  );
};

// =========================================
// STATISTICS CARD
// =========================================
const StatCard = ({
  title,
  value,
  icon: Icon,
  color,
  description,
}) => {
  const colors = {
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <h3 className="mt-2 text-3xl font-bold text-slate-900">
          {value}
        </h3>

        <p className="mt-2 text-xs text-slate-400">
          {description}
        </p>
      </div>

      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${colors[color]}`}
      >
        <Icon />
      </div>
    </div>
  );
};

// =========================================
// ACTION BUTTON
// =========================================
const ActionButton = ({
  title,
  color,
  onClick,
  icon,
  disabled,
}) => {
  const colors = {
    amber: "bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white",
    blue: "bg-blue-50 text-blue-600 hover:bg-blue-500 hover:text-white",
    red: "bg-red-50 text-red-500 hover:bg-red-500 hover:text-white",
  };

  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-9 w-9 items-center justify-center rounded-lg transition duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${colors[color]}`}
    >
      {icon}
    </button>
  );
};

export default EventList;
