
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import EventModal from "./models/viewEvent.modal.jsx";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const EventSkeleton = () => (
  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white animate-pulse">
    <div className="h-52 bg-slate-200" />
    <div className="space-y-3 p-5">
      <div className="h-5 w-3/4 rounded bg-slate-200" />
      <div className="h-4 w-1/2 rounded bg-slate-100" />
      <div className="h-4 w-1/3 rounded bg-slate-100" />
    </div>
  </div>
);

const EventCard = ({ event, type, onClick }) => {
  const isUpcoming = type === "upcoming";

  return (
    <motion.button
      type="button"
      variants={fadeUp}
      onClick={onClick}
      className="group w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
    >
      <div className="relative h-52 overflow-hidden bg-slate-100">
        {event.image ? (
          <img
            src={event.image}
            alt={event.title || "Event"}
            loading="lazy"
            className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
              !isUpcoming ? "grayscale-[25%] group-hover:grayscale-0" : ""
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
            <span className="text-6xl">🎯</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${
            isUpcoming
              ? "bg-orange-500 text-white"
              : "bg-slate-800/90 text-white"
          }`}
        >
          {isUpcoming ? "Upcoming" : "Completed"}
        </span>

        <div className="absolute bottom-4 left-4 right-4">
          <p className="flex items-center gap-2 text-sm font-medium text-white">
            <span>📅</span>
            {formatDate(event.date)}
          </p>
        </div>
      </div>

      <div className="p-5">
        <h3 className="line-clamp-2 text-xl font-bold text-slate-900 transition group-hover:text-orange-600">
          {event.title}
        </h3>

        {event.subTitle && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {event.subTitle}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {isUpcoming ? "Mark your calendar" : "Event highlights"}
          </span>

          <span className="flex items-center gap-2 text-sm font-bold text-orange-600 transition group-hover:gap-3">
            View Details
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </motion.button>
  );
};

const EventSection = ({ title, subtitle, events, type, onView }) => {
  const isUpcoming = type === "upcoming";

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isUpcoming ? "bg-orange-500" : "bg-slate-400"
              }`}
            />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              {isUpcoming ? "What's next" : "Our journey"}
            </span>
          </div>

          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>

        <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600">
          {events.length} {events.length === 1 ? "Event" : "Events"}
        </span>
      </div>

      {events.length > 0 ? (
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {events.map((event) => (
            <EventCard
              key={event._id}
              event={event}
              type={type}
              onClick={() => onView(event._id)}
            />
          ))}
        </motion.div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <div className="mb-3 text-4xl">
            {isUpcoming ? "📅" : "📸"}
          </div>
          <h3 className="text-lg font-bold text-slate-800">
            {isUpcoming ? "No Upcoming Events" : "No Past Events Yet"}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            {isUpcoming
              ? "Stay connected with our lab for announcements about upcoming activities and events."
              : "Our event memories and completed activities will appear here."}
          </p>
        </div>
      )}
    </section>
  );
};

const Events = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedEventId, setSelectedEventId] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_BASE}/events`
      );

      const events = Array.isArray(data.data) ? data.data : [];

      // Compare calendar dates rather than the current time.
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const validEvents = events.filter(
        (event) => event.date && !Number.isNaN(new Date(event.date).getTime())
      );

      const upcoming = validEvents
        .filter((event) => {
          const eventDate = new Date(event.date);
          eventDate.setHours(0, 0, 0, 0);
          return eventDate >= today;
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date));

      const past = validEvents
        .filter((event) => {
          const eventDate = new Date(event.date);
          eventDate.setHours(0, 0, 0, 0);
          return eventDate < today;
        })
        .sort((a, b) => new Date(b.date) - new Date(a.date));

      setUpcomingEvents(upcoming);
      setPastEvents(past);
    } catch (err) {
      console.error("Error fetching events:", err);
      setError(
        err.response?.data?.message || "Unable to load events. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const totalEvents = upcomingEvents.length + pastEvents.length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#080f1f] px-6 py-20 sm:py-24">
        <div className="absolute inset-0 -z-10 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-orange-500/20 blur-[100px]" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />

        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mx-auto max-w-5xl text-center"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
              e-Yantra Lab · GEC Kishanganj
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-7 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Events & <span className="text-orange-500">Activities</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Discover the workshops, technical activities, competitions, and
            experiences that bring our e-Yantra community together.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-4"
          >
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-3xl font-black text-orange-400">
                {loading ? "—" : upcomingEvents.length}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Upcoming
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-3xl font-black text-white">
                {loading ? "—" : pastEvents.length}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Past Events
              </p>
            </div>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-orange-600 via-orange-400 to-transparent" />
      </section>

      {/* Events Content */}
      <main className="mx-auto max-w-7xl space-y-16 px-6 py-16">
        {loading ? (
          <div className="space-y-12">
            {[1, 2].map((section) => (
              <section key={section} className="space-y-6">
                <div className="h-8 w-56 animate-pulse rounded bg-slate-200" />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((card) => (
                    <EventSkeleton key={card} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-white px-6 py-14 text-center">
            <div className="text-4xl">⚠️</div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Something went wrong
            </h2>
            <p className="mt-2 text-sm text-slate-500">{error}</p>
            <button
              onClick={fetchEvents}
              className="mt-6 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <EventSection
              title="Upcoming Events"
              subtitle="Be part of what's happening next."
              events={upcomingEvents}
              type="upcoming"
              onView={setSelectedEventId}
            />

            <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

            <EventSection
              title="Past Events"
              subtitle="Explore the activities and experiences we've shared."
              events={pastEvents}
              type="past"
              onView={setSelectedEventId}
            />

            {totalEvents > 0 && (
              <div className="rounded-3xl bg-[#080f1f] px-6 py-10 text-center sm:px-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  Learn · Build · Innovate
                </p>
                <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                  Every Event Is an Opportunity to Grow.
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
                  Stay curious, participate in technical activities, and
                  keep exploring new possibilities with the e-Yantra Lab.
                </p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Event Details Modal */}
      {selectedEventId && (
        <EventModal
          id={selectedEventId}
          onClose={() => setSelectedEventId(null)}
        />
      )}
    </div>
  );
};

export default Events;
