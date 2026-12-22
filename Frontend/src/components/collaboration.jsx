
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

const activities = [
  {
    icon: "🛠️",
    title: "Technical Workshops",
    description:
      "Practical sessions introducing students to robotics, embedded systems, electronics, programming, sensors, and automation.",
    tag: "Hands-on Learning",
  },
  {
    icon: "💡",
    title: "Hackathons & Innovation",
    description:
      "Collaborative problem-solving events where students turn ideas into prototypes and develop solutions to real-world challenges.",
    tag: "Creative Thinking",
  },
  {
    icon: "🏆",
    title: "Technical Competitions",
    description:
      "Encouraging students to participate in robotics challenges, project exhibitions, technical events, and national-level competitions.",
    tag: "Student Exposure",
  },
  {
    icon: "🤖",
    title: "Robotics & Prototyping",
    description:
      "Exploring robot design, sensor integration, microcontrollers, control systems, and the development of working prototypes.",
    tag: "Practical Projects",
  },
  {
    icon: "👨‍💻",
    title: "Peer Learning",
    description:
      "Creating an environment where students share knowledge, work in teams, exchange ideas, and learn from one another.",
    tag: "Teamwork",
  },
  {
    icon: "📚",
    title: "Technical Resources",
    description:
      "Promoting access to learning materials, technical documentation, project guidance, and open-source tools.",
    tag: "Continuous Learning",
  },
];

const benefits = [
  {
    icon: "🎯",
    title: "Practical Skill Development",
    description:
      "Apply classroom concepts through experiments, hardware development, programming, and project-based learning.",
  },
  {
    icon: "🌐",
    title: "Broader Exposure",
    description:
      "Explore robotics and emerging technologies while learning about technical challenges beyond the classroom.",
  },
  {
    icon: "🤝",
    title: "Collaboration & Teamwork",
    description:
      "Work with students from different engineering disciplines and develop communication and problem-solving skills.",
  },
  {
    icon: "🚀",
    title: "Innovation & Career Growth",
    description:
      "Build practical projects, develop a technical portfolio, and gain experience useful for future academic and career opportunities.",
  },
];

const collaborationSteps = [
  {
    number: "01",
    title: "Learn",
    description:
      "Build a foundation through technical resources, workshops, demonstrations, and guided learning.",
  },
  {
    number: "02",
    title: "Experiment",
    description:
      "Explore hardware, software, sensors, and robotics concepts through practical experiments.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Work in interdisciplinary teams to design, develop, and test functional prototypes.",
  },
  {
    number: "04",
    title: "Showcase",
    description:
      "Present projects, exchange feedback, participate in events, and continue improving your solutions.",
  },
];

const Collaboration = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 px-6 pb-24 pt-24 text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="relative mx-auto max-w-5xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            <span className="h-2 w-2 rounded-full bg-orange-400" />
            Connecting Ideas · Inspiring Innovation
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Collaboration &
            <span className="block text-orange-500">Innovation</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Bringing together the e-Yantra initiative at IIT Bombay and the
            e-Yantra Lab at GEC Kishanganj to encourage hands-on engineering,
            robotics education, interdisciplinary learning, and student innovation.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap justify-center gap-4"
          >
            <a
              href="https://www.e-yantra.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-orange-500 px-6 py-3 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
            >
              Explore e-Yantra
              <span className="ml-2">↗</span>
            </a>

            <Link
              to="/contact"
              className="rounded-xl border border-white/20 px-6 py-3 font-bold text-white transition hover:border-orange-400 hover:bg-white/5"
            >
              Get in Touch
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mx-auto mt-14 flex max-w-2xl flex-col items-center justify-center gap-5 sm:flex-row sm:gap-10"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-2">
                <img
                  src="/image/e_yantra.svg"
                  alt="e-Yantra logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-left">
                <p className="font-bold text-white">e-Yantra</p>
                <p className="text-xs text-slate-400">IIT Bombay initiative</p>
              </div>
            </div>

            <div className="text-2xl font-light text-orange-400">×</div>

            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-2">
                <img
                  src="/image/geck.gif"
                  alt="GEC Kishanganj logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-left">
                <p className="font-bold text-white">GEC Kishanganj</p>
                <p className="text-xs text-slate-400">e-Yantra Lab</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              About the Collaboration
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Learning Beyond
              <span className="text-orange-600"> Classrooms</span>
            </h2>

            <div className="mt-6 space-y-4 leading-8 text-slate-600">
              <p>
                e-Yantra is an educational initiative hosted at IIT Bombay
                that promotes engineering education through robotics,
                embedded systems, and project-based learning.
              </p>

              <p>
                The e-Yantra Lab at Government Engineering College,
                Kishanganj aims to bring this spirit of practical engineering
                into the student learning environment. It encourages students
                to explore technology, experiment with hardware and software,
                and develop solutions through collaborative projects.
              </p>

              <p>
                The broader goal is to connect theoretical knowledge with
                practical implementation, helping students develop the
                confidence and technical skills needed to become innovators
                and problem-solvers.
              </p>
            </div>

            <div className="mt-7 rounded-xl border-l-4 border-orange-500 bg-orange-50 p-5">
              <p className="font-semibold leading-7 text-slate-800">
                "Learn by doing, innovate by experimenting, and grow by
                collaborating."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl border-2 border-orange-500/30" />

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-8 text-white shadow-2xl sm:p-10">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-orange-500/20 blur-3xl" />

              <div className="relative">
                <span className="text-5xl">🤖</span>
                <h3 className="mt-6 text-2xl font-bold">
                  Engineering Meets Innovation
                </h3>
                <p className="mt-4 leading-7 text-slate-300">
                  A practical learning environment where electronics,
                  mechanical engineering, computer science, and programming
                  come together to create meaningful projects.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  {["Robotics", "Embedded Systems", "Programming", "Automation"].map(
                    (item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm font-semibold text-slate-200"
                      >
                        <span className="mr-2 text-orange-400">✦</span>
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Activities */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              What We Encourage
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Key Collaborative Activities
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Opportunities that encourage students to learn, build,
              experiment, and share their technical knowledge.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activities.map((activity) => (
              <motion.div
                key={activity.title}
                variants={fadeUp}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:bg-white hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-3xl transition-colors group-hover:bg-orange-500">
                  <span className="transition-transform group-hover:scale-110">
                    {activity.icon}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {activity.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {activity.description}
                </p>

                <span className="mt-5 inline-block rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-700">
                  {activity.tag}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Learning journey */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              From Ideas to Implementation
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              The Project-Based Learning Journey
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              A simple approach to transforming curiosity into practical
              engineering experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {collaborationSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-4xl font-black text-orange-100">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

                {index !== collaborationSteps.length - 1 && (
                  <span className="absolute -right-4 top-10 z-10 hidden text-2xl font-light text-orange-500 md:block">
                    →
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Why Collaboration Matters
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Building More Than Technical Skills
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Collaborative engineering helps students develop the technical
              and personal skills required to work on complex challenges.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex gap-5 rounded-2xl border border-slate-200 p-6 transition hover:border-orange-200 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-2xl">
                  {benefit.icon}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 px-7 py-14 text-center text-white sm:px-12">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-4xl">🚀</span>
            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              Be Part of the Innovation
            </h2>
            <p className="mt-5 leading-7 text-slate-300">
              Have an idea, want to build a project, or interested in
              participating in technical activities? Connect with the
              e-Yantra Lab at GEC Kishanganj and take your first step
              towards practical innovation.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-xl bg-orange-500 px-7 py-3 font-bold text-white transition hover:bg-orange-600"
              >
                Contact the Lab
              </Link>

              <Link
                to="/onGoingProjects"
                className="rounded-xl border border-white/20 px-7 py-3 font-bold text-white transition hover:border-orange-400 hover:bg-white/5"
              >
                Explore Our Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collaboration;
