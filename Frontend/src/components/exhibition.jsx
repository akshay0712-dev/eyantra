
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const exhibitionHighlights = [
  {
    icon: "🤖",
    title: "Robotics Demonstrations",
    description:
      "Explore robotics concepts through demonstrations of robotic systems, automation, and intelligent machines.",
  },
  {
    icon: "💡",
    title: "Student Innovations",
    description:
      "Discover creative ideas, engineering solutions, and innovative projects developed by our students.",
  },
  {
    icon: "⚙️",
    title: "Working Prototypes",
    description:
      "Get a closer look at hardware prototypes, embedded systems, sensors, and practical engineering applications.",
  },
  {
    icon: "🎓",
    title: "Technical Learning",
    description:
      "Learn about the technologies, challenges, and ideas behind multidisciplinary student projects.",
  },
];

const Exhibition = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="absolute inset-0 opacity-[0.06]"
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
          className="relative mx-auto max-w-5xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="mb-5 inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold tracking-wider text-orange-400"
          >
            E-YANTRA LAB · GEC KISHANGANJ
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl"
          >
            Exhibition &{" "}
            <span className="text-orange-500">Innovation Showcase</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto max-w-3xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            A platform to explore ideas, experience technology, and witness
            engineering creativity. Discover the projects and innovations
            emerging from the e-Yantra Lab at Government Engineering College,
            Kishanganj.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap justify-center gap-4"
          >
            <a
              href="#coming-soon"
              className="rounded-lg bg-orange-500 px-7 py-3 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Explore Exhibition
            </a>

            <Link
              to="/onGoingProjects"
              className="rounded-lg border border-white/20 px-7 py-3 font-semibold text-white transition hover:border-orange-400 hover:bg-white/5"
            >
              View Student Projects
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-6xl"
        >
          <motion.div variants={fadeUp} className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Discover & Experience
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Where Ideas Meet Innovation
            </h2>
            <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
              An exhibition is more than a display of projects. It is an
              opportunity for students to present their work, share knowledge,
              exchange ideas, and demonstrate how classroom concepts can be
              transformed into practical engineering solutions.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {exhibitionHighlights.map((item) => (
              <motion.div
                variants={fadeUp}
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-3xl transition group-hover:bg-orange-100">
                  {item.icon}
                </div>
                <h3 className="mb-3 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Coming Soon */}
      <section id="coming-soon" className="px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-900 px-6 py-16 text-center text-white shadow-2xl sm:px-12"
        >
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl border border-orange-400/30 bg-orange-500/10 text-5xl">
              🚀
            </div>

            <span className="rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-400">
              Coming Soon
            </span>

            <h2 className="mt-7 text-3xl font-extrabold sm:text-4xl">
              Something Exciting Is <span className="text-orange-500">Coming!</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              We are preparing this space to showcase student innovations,
              engineering projects, and technological creativity. Exhibition
              details, highlights, and updates will be published here soon.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/onGoingProjects"
                className="rounded-lg bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-orange-600"
              >
                Explore Ongoing Projects
              </Link>

              <Link
                to="/contact"
                className="rounded-lg border border-white/20 px-7 py-3 font-semibold text-white transition hover:border-orange-400 hover:bg-white/5"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Closing Message */}
      <section className="border-t border-slate-200 bg-white px-6 py-12 text-center">
        <p className="text-lg font-semibold text-slate-800">
          Imagine. Create. Innovate. Inspire.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          e-Yantra Lab · Government Engineering College, Kishanganj
        </p>
      </section>
    </div>
  );
};

export default Exhibition;
