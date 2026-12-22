
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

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

const competitionTypes = [
  {
    icon: "🤖",
    title: "Robotics Challenges",
    description:
      "Explore challenges involving robot design, automation, navigation, and problem-solving through practical engineering.",
    tag: "Robotics",
  },
  {
    icon: "💻",
    title: "Coding Competitions",
    description:
      "Test programming skills, logical thinking, and algorithmic problem-solving through coding challenges.",
    tag: "Programming",
  },
  {
    icon: "🚀",
    title: "Innovation Challenges",
    description:
      "Turn creative ideas into practical solutions by designing prototypes and developing technology-driven projects.",
    tag: "Innovation",
  },
  {
    icon: "⚡",
    title: "Hackathons",
    description:
      "Collaborate with fellow students, build solutions, and transform ideas into working prototypes within a limited time.",
    tag: "Teamwork",
  },
  {
    icon: "⚙️",
    title: "Hardware & IoT",
    description:
      "Apply electronics, sensors, microcontrollers, and embedded systems to solve real-world engineering problems.",
    tag: "Hardware",
  },
  {
    icon: "🏆",
    title: "Technical Events",
    description:
      "Participate in technical activities that encourage creativity, presentation skills, collaboration, and learning.",
    tag: "Technical",
  },
];

const Competition = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white">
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
            Competitions &{" "}
            <span className="text-orange-500">Challenges</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto max-w-3xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Challenge your abilities, build innovative solutions, and turn
            engineering knowledge into practical experience. Discover
            opportunities to learn, compete, collaborate, and grow.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap justify-center gap-4"
          >
            <a
              href="#competition-areas"
              className="rounded-lg bg-orange-500 px-7 py-3 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Explore Challenges
            </a>

            <Link
              to="/onGoingProjects"
              className="rounded-lg border border-white/20 px-7 py-3 font-semibold text-white transition hover:border-orange-400 hover:bg-white/5"
            >
              Explore Projects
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
              Learn Beyond Classrooms
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Compete. Collaborate. Innovate.
            </h2>

            <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
              Technical competitions provide an opportunity to apply
              theoretical knowledge, experiment with new technologies, and
              develop solutions to challenging problems. They also help
              students strengthen teamwork, creativity, communication, and
              critical-thinking skills.
            </p>
          </motion.div>

          {/* Competition Categories */}
          <motion.div
            id="competition-areas"
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {competitionTypes.map((item) => (
              <motion.div
                variants={fadeUp}
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-3xl transition group-hover:bg-orange-100">
                  {item.icon}
                </div>

                <span className="mb-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  {item.tag}
                </span>

                <h3 className="mb-3 text-xl font-bold text-slate-900">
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

      {/* Why Participate */}
      <section className="bg-white px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center"
        >
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Your Growth Matters
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Why Participate in Technical Competitions?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Competitions are a great way to move beyond theoretical
              understanding and test your skills in real-world situations.
              Every challenge offers an opportunity to learn something new.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-lg bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-orange-600"
            >
              Get in Touch
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              ["01", "Practical Experience"],
              ["02", "Problem Solving"],
              ["03", "Team Collaboration"],
              ["04", "Creative Thinking"],
              ["05", "Technical Confidence"],
              ["06", "Project Development"],
            ].map(([number, title]) => (
              <div
                key={number}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 transition hover:border-orange-300"
              >
                <span className="text-sm font-extrabold text-orange-500">
                  {number}
                </span>
                <h3 className="mt-3 font-bold text-slate-800">{title}</h3>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Coming Soon */}
      <section className="px-6 py-20">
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
              🏆
            </div>

            <span className="rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-400">
              Coming Soon
            </span>

            <h2 className="mt-7 text-3xl font-extrabold sm:text-4xl">
              The Next Challenge Awaits!
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Competition announcements, participation details, event
              schedules, and results will be published here as they become
              available. Stay connected and get ready to put your skills to
              the test.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex rounded-lg bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-orange-600"
            >
              Contact the Lab
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Closing */}
      <section className="border-t border-slate-200 bg-white px-6 py-12 text-center">
        <p className="text-lg font-semibold text-slate-800">
          Think Big. Build Bold. Compete Beyond Limits.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          e-Yantra Lab · Government Engineering College, Kishanganj
        </p>
      </section>
    </div>
  );
};

export default Competition;
