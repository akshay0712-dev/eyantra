
import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14 },
  },
};

const highlights = [
  {
    icon: "⚙️",
    title: "Hands-on Engineering",
    description:
      "Explore engineering concepts by working with hardware, tools, sensors, and practical experiments.",
  },
  {
    icon: "🤖",
    title: "Robotics & Automation",
    description:
      "Discover robotics, autonomous systems, and the technologies shaping intelligent machines.",
  },
  {
    icon: "💡",
    title: "Innovation",
    description:
      "Encourage curiosity, experimentation, and creative approaches to real-world challenges.",
  },
  {
    icon: "🤝",
    title: "Teamwork",
    description:
      "Build the ability to collaborate across disciplines, share ideas, and learn together.",
  },
];

const visionPoints = [
  {
    number: "01",
    title: "Interdisciplinary Learning",
    description:
      "Integrating Electronics, Mechanical, Electrical, and Computer Engineering to help students understand how different technologies work together.",
  },
  {
    number: "02",
    title: "Practical Innovation",
    description:
      "Encouraging students to turn theoretical concepts into working prototypes, experiments, and meaningful engineering projects.",
  },
  {
    number: "03",
    title: "Future-ready Engineers",
    description:
      "Developing technical expertise, critical thinking, adaptability, and problem-solving abilities for emerging fields.",
  },
];

function Heading({ eyebrow, title, description, light = false }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-2xl"
    >
      <p
        className={`text-xs sm:text-sm uppercase tracking-[0.22em] font-bold ${
          light ? "text-orange-400" : "text-orange-600"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`mt-4 text-3xl sm:text-4xl lg:text-[2.8rem] leading-tight font-bold tracking-tight ${
          light ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base sm:text-lg leading-8 ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

function About() {
  return (
    <main className="bg-white text-slate-900 font-sans overflow-hidden">

      {/* PAGE HEADER */}
      <section className="relative bg-slate-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[110px]" />
          <div className="absolute -bottom-48 left-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 text-orange-300 text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
                <span className="w-8 h-[2px] bg-orange-500" />
                E-Yantra Lab · GEC Kishanganj
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight"
            >
              About <span className="text-orange-400">Us.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-lg sm:text-xl text-slate-300 leading-9 max-w-2xl"
            >
              Discover the E-Yantra Lab at Government Engineering College,
              Kishanganj — a space for interdisciplinary learning, robotics,
              experimentation, and innovation.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex items-center gap-3 text-sm text-slate-400"
            >
              <span>About the Lab</span>
              <span className="text-orange-500">/</span>
              <span>Our Identity</span>
              <span className="text-orange-500">/</span>
              <span>Our Vision</span>
            </motion.div>
          </motion.div>
        </div>

        <div className="h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-transparent" />
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24">

            <div>
              <Heading
                eyebrow="Who We Are"
                title="A place where engineering comes to life."
                description="Learning goes beyond textbooks when students get the opportunity to explore, experiment, and create."
              />

              <div className="mt-9 hidden lg:block border-l-2 border-orange-500 pl-6">
                <p className="text-slate-500 text-sm leading-7">
                  E-Yantra Lab
                </p>
                <p className="text-xl font-bold text-slate-900 mt-1">
                  Government Engineering College, Kishanganj
                </p>
              </div>
            </div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="space-y-6"
            >
              <motion.p
                variants={fadeUp}
                className="text-lg leading-9 text-slate-600"
              >
                The{" "}
                <strong className="text-slate-900">
                  E-Yantra Lab at Government Engineering College (GEC),
                  Kishanganj
                </strong>{" "}
                warmly welcomes students and faculty to explore the exciting
                world of interdisciplinary engineering. The lab primarily
                integrates Electronics, Mechanical, and Electrical Engineering,
                providing a collaborative environment for innovation and
                hands-on learning.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-lg leading-9 text-slate-600"
              >
                Students who engage with the lab are exposed to a wide range
                of technical experiences that help bridge the gap between
                theoretical knowledge and practical application. The emphasis
                is on understanding concepts by building, testing, and
                experimenting.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-lg leading-9 text-slate-600"
              >
                Under the guidance of E-Yantra coordinators, students are
                encouraged to take on multidisciplinary projects that foster
                teamwork, innovation, and technical expertise. Our goal is to
                nurture engineers who can approach challenges with creativity
                and confidence.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="text-lg leading-9 text-slate-600"
              >
                We look forward to witnessing the groundbreaking projects and
                remarkable growth of our students as they continue to explore
                and contribute to the world of robotics and engineering.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LAB FACILITIES */}
      <section className="bg-slate-50 py-20 sm:py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
            <Heading
              eyebrow="Inside Our Lab"
              title="Learning through practical experience."
              description="The lab provides resources that allow students to explore engineering beyond the classroom."
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {[
                {
                  icon: "🖨️",
                  title: "FDM 3D Printers",
                  text: "Explore physical prototyping and understand the process of turning digital designs into real objects.",
                },
                {
                  icon: "🔌",
                  title: "General-purpose Boards",
                  text: "Experiment with electronic circuits, embedded systems, and hardware development.",
                },
                {
                  icon: "📡",
                  title: "Advanced Sensors",
                  text: "Understand how machines interact with and collect information from their surroundings.",
                },
                {
                  icon: "🧩",
                  title: "Technical Modules",
                  text: "Work with different components and modules to develop practical engineering solutions.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 hover:border-orange-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* AETHERSWARM */}
      <section className="bg-slate-950 py-24 sm:py-28 relative overflow-hidden">
        <div className="absolute -right-40 top-10 w-[450px] h-[450px] bg-orange-500/10 blur-[130px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="max-w-3xl">
            <Heading
              eyebrow="Our Identity"
              title="Why AetherSwarm?"
              description="A name that reflects our vision of innovation, intelligence, and collaboration."
              light
            />

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-7 text-slate-300 text-lg leading-9"
            >
              We chose the name AetherSwarm because it represents the
              connection between futuristic technology and collective
              intelligence. It captures our interest in intelligent systems
              and the possibilities that emerge when individual components
              work together.
            </motion.p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative p-8 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.04] overflow-hidden group hover:border-orange-400/50 transition-colors"
            >
              <span className="absolute right-5 top-0 text-[130px] font-black text-white/[0.035]">
                A
              </span>

              <div className="relative">
                <span className="text-4xl">✨</span>
                <p className="mt-8 text-sm text-orange-400 font-bold uppercase tracking-[0.2em]">
                  The First Element
                </p>
                <h3 className="mt-3 text-4xl font-bold text-white">
                  Aether
                </h3>
                <p className="mt-5 text-slate-400 text-base leading-8 max-w-md">
                  Aether symbolizes limitless possibilities, futuristic
                  technology, and the invisible connections that link
                  autonomous systems.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative p-8 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.04] overflow-hidden group hover:border-orange-400/50 transition-colors"
            >
              <span className="absolute right-5 top-0 text-[130px] font-black text-white/[0.035]">
                S
              </span>

              <div className="relative">
                <span className="text-4xl">🐜</span>
                <p className="mt-8 text-sm text-orange-400 font-bold uppercase tracking-[0.2em]">
                  The Second Element
                </p>
                <h3 className="mt-3 text-4xl font-bold text-white">
                  Swarm
                </h3>
                <p className="mt-5 text-slate-400 text-base leading-8 max-w-md">
                  Swarm represents swarm robotics, where multiple small robots
                  work together harmoniously, like a colony of ants or a flock
                  of birds, to accomplish complex tasks efficiently.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-orange-500/10 border border-orange-400/20">
            <p className="text-orange-300 text-sm font-bold uppercase tracking-[0.18em]">
              Together, AetherSwarm represents
            </p>
            <p className="mt-3 text-xl sm:text-2xl text-white font-semibold leading-relaxed">
              Intelligent collaboration, autonomous systems, and the power
              of collective innovation.
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <Heading
            eyebrow="What We Encourage"
            title="The principles behind our work."
            description="Our lab aims to create an environment where students develop not only technical knowledge, but also the mindset to apply it."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -7 }}
                className="p-7 rounded-2xl border border-slate-200 bg-white hover:shadow-xl hover:shadow-slate-900/5 hover:border-orange-300 transition-all duration-300"
              >
                <div className="text-4xl">{item.icon}</div>

                <p className="mt-6 text-xs font-bold tracking-widest text-orange-600">
                  0{index + 1}
                </p>

                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* VISION */}
      <section className="bg-slate-50 py-24 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-24">

            <div>
              <Heading
                eyebrow="Looking Ahead"
                title="Our Vision."
                description="To inspire the next generation of engineers to explore, innovate, and create technology that makes a difference."
              />

              <div className="mt-10 p-7 rounded-2xl bg-slate-950">
                <p className="text-orange-400 text-xs uppercase tracking-[0.2em] font-bold">
                  AetherSwarm
                </p>
                <p className="mt-4 text-2xl text-white font-bold leading-snug">
                  Think beyond boundaries. Build beyond imagination.
                </p>
              </div>
            </div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="space-y-9"
            >
              {visionPoints.map((item) => (
                <motion.div
                  variants={fadeUp}
                  key={item.number}
                  className="flex gap-5 sm:gap-7"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                    {item.number}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-slate-600 leading-8">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CLOSING MESSAGE */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="w-12 h-1 bg-orange-500 mx-auto rounded-full" />

            <h2 className="mt-8 text-3xl sm:text-4xl font-bold text-slate-950">
              Building tomorrow, together.
            </h2>

            <p className="mt-6 text-slate-600 text-lg leading-9">
              At the E-Yantra Lab, we are committed to inspiring and empowering
              the next generation of engineers. We believe that curiosity,
              collaboration, and the courage to experiment can turn ideas into
              meaningful innovations.
            </p>

            <p className="mt-7 text-orange-600 font-bold text-lg">
              Learn. Experiment. Innovate.
            </p>
          </motion.div>
        </div>
      </section>

    </main>
  );
}

export default About;
