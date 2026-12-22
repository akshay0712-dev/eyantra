
import React from "react";
import { motion } from "framer-motion";

const coordinatorData = [
  {
    name: "Mr. Saket Saurabh",
    department: "Mechanical Engineering",
    img: "Shak.jpeg",
    role: "Faculty Coordinator",
    number: "01",
  },
  {
    name: "Mr. Rigvendra Kr. Vardhan",
    department: "Electronics and Communication",
    img: "Rig.png",
    role: "Faculty Coordinator",
    number: "02",
  },
  {
    name: "Miss Manita Kumari",
    department: "Electrical Engineering",
    img: "Manita.png",
    role: "Faculty Coordinator",
    number: "03",
  },
  {
    name: "Mr. Lalan Kumar Ram",
    department: "Computer Science and Engineering",
    img: "lalan.png",
    role: "Faculty Coordinator",
    number: "04",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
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

const Coordinator = () => {
  return (
    <main className="bg-slate-50 min-h-screen font-sans">

      {/* PAGE HEADER */}
      <section className="relative bg-slate-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-32 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[110px]" />
          <div className="absolute -bottom-40 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />

          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-20 pb-24 sm:pt-24 sm:pb-28">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="flex items-center gap-3 text-orange-400 text-xs sm:text-sm font-bold uppercase tracking-[0.22em]"
            >
              <span className="w-8 h-[2px] bg-orange-500" />
              E-Yantra Lab · GEC Kishanganj
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight"
            >
              Meet Our <span className="text-orange-400">Coordinators.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-slate-300 text-lg sm:text-xl leading-9 max-w-2xl"
            >
              Meet the faculty members guiding our students, supporting
              interdisciplinary learning, and encouraging innovation in
              robotics and engineering.
            </motion.p>
          </motion.div>
        </div>

        <div className="h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-16 pb-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5"
        >
          <div>
            <p className="text-orange-600 text-xs font-bold tracking-[0.22em] uppercase">
              The People Behind the Lab
            </p>

            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-950">
              Our Faculty Coordinators
            </h2>

            <p className="mt-4 text-slate-500 text-base leading-7 max-w-2xl">
              Faculty members from different engineering disciplines working
              together to guide and support the E-Yantra Lab.
            </p>
          </div>

          <div className="flex items-center gap-3 text-slate-500 text-sm font-medium">
            <span className="text-3xl font-bold text-orange-500">
              {String(coordinatorData.length).padStart(2, "0")}
            </span>
            Faculty Coordinators
          </div>
        </motion.div>
      </section>

      {/* COORDINATOR CARDS */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-8 pb-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {coordinatorData.map((coordinator) => (
            <motion.article
              key={coordinator.name}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-orange-300 shadow-sm hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300"
            >
              {/* IMAGE */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-slate-200">
                <img
                  src={`/image/${coordinator.img}`}
                  alt={`Portrait of ${coordinator.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-70" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wider">
                    FACULTY
                  </span>
                </div>

                <span className="absolute bottom-4 right-5 text-5xl font-black text-white/30">
                  {coordinator.number}
                </span>
              </div>

              {/* DETAILS */}
              <div className="p-6">
                <div className="w-10 h-1 bg-orange-500 rounded-full mb-5 transition-all duration-300 group-hover:w-16" />

                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {coordinator.name}
                </h3>

                <p className="mt-3 text-sm text-slate-500 leading-6 min-h-[48px]">
                  {coordinator.department}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">
                    {coordinator.role}
                  </span>

                  <span className="text-slate-300 group-hover:text-orange-500 transition-colors">
                    ✦
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >
            <div>
              <p className="text-orange-600 text-xs font-bold uppercase tracking-[0.2em]">
                Guidance · Knowledge · Innovation
              </p>

              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-950">
                Empowering the next generation of engineers.
              </h2>

              <p className="mt-3 text-slate-500 leading-7 max-w-2xl">
                Through mentorship and practical learning, our faculty
                coordinators help students explore ideas and develop their
                engineering skills.
              </p>
            </div>

            <div className="hidden md:block text-6xl text-orange-500/20 font-black">
              E-Y
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Coordinator;
