
import React from "react";
import { motion } from "framer-motion";

const representativesData = [
  {
    name: "Nishant Kumar",
    department: "Electronics and Communication",
    img: "Nishant.png",
    Batch: "2021-25",
  },
  {
    name: "Md Nafees Alam",
    department: "Electronics and Communication",
    img: "Nafees.png",
    Batch: "2021-25",
  },
  {
    name: "Prince Kumar",
    department: "Electronics and Communication",
    img: "Prince.png",
    Batch: "2021-25",
  },
];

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
    transition: { staggerChildren: 0.15 },
  },
};

const Representatives = () => {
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
          className="relative mx-auto max-w-4xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            <span className="h-2 w-2 rounded-full bg-orange-400" />
            Student Leadership · Teamwork
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Student <span className="text-orange-500">Representatives</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Meet the students who help connect the e-Yantra Lab with the
            student community at Government Engineering College, Kishanganj.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mx-auto mt-9 h-1 w-24 rounded-full bg-gradient-to-r from-orange-400 to-orange-600"
          />
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="mx-auto -mt-8 max-w-6xl px-6">
        <div className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:grid-cols-3 sm:p-8">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-slate-900">
              {representativesData.length}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Student Representatives
            </p>
          </div>

          <div className="border-t border-slate-200 pt-5 text-center sm:border-l sm:border-t-0 sm:pt-0">
            <p className="text-3xl font-extrabold text-orange-600">01</p>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Department Represented
            </p>
          </div>

          <div className="border-t border-slate-200 pt-5 text-center sm:border-l sm:border-t-0 sm:pt-0">
            <p className="text-3xl font-extrabold text-slate-900">2021–25</p>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Batch
            </p>
          </div>
        </div>
      </section>

      {/* Representatives */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
            Meet the Team
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Our Student Representatives
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Student representatives help promote participation, encourage
            collaboration, and support communication between students and
            the e-Yantra Lab.
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {representativesData.map((representative, index) => (
            <motion.article
              key={representative.name}
              variants={fadeUp}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-900/10"
            >
              {/* Portrait */}
              <div className="relative h-80 overflow-hidden bg-slate-200">
                <img
                  src={`/image/${representative.img}`}
                  alt={representative.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/80 to-transparent" />

                <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  Student Representative
                </span>

                <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white shadow-lg">
                  0{index + 1}
                </span>
              </div>

              {/* Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-orange-600">
                  {representative.name}
                </h3>

                <div className="mt-4 flex items-start gap-3">
                  <span className="mt-0.5 text-orange-500">▣</span>
                  <p className="text-sm leading-6 text-slate-600">
                    {representative.department}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Academic Batch
                  </span>

                  <span className="rounded-lg bg-orange-50 px-3 py-1.5 text-sm font-bold text-orange-700">
                    {representative.Batch}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* Role of Representatives */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Their Contribution
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              The Role of Student Representatives
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Building an active and collaborative student community around
              technology, engineering, and innovation.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "📢",
                title: "Communication",
                description:
                  "Help share lab activities, announcements, and opportunities with fellow students.",
              },
              {
                icon: "🤝",
                title: "Coordination",
                description:
                  "Encourage student participation and support coordination during technical activities.",
              },
              {
                icon: "💡",
                title: "Engagement",
                description:
                  "Promote interest in robotics, embedded systems, and hands-on engineering.",
              },
              {
                icon: "🌱",
                title: "Community",
                description:
                  "Encourage peer learning, teamwork, and a culture of innovation.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-orange-200 hover:shadow-lg"
              >
                <span className="text-3xl">{item.icon}</span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="px-6 py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 px-7 py-12 text-center text-white sm:px-12">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative">
            <span className="text-4xl">🤝</span>
            <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
              Stronger Together, Better Through Innovation
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
              Student participation and collaboration are essential to
              building an active technical community. Together, we can
              explore new ideas, learn new skills, and create meaningful
              engineering projects.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Representatives;
