
import React from "react";
import { motion } from "framer-motion";

const hardware = [
  {
    icon: "🖨️",
    name: "3D Printer",
    detail: "Ender 3 Model",
    category: "Rapid Prototyping",
  },
  {
    icon: "🍓",
    name: "Raspberry Pi 3A+",
    detail: "Single-board computing platform",
    category: "Development Board",
  },
  {
    icon: "🔌",
    name: "STM32",
    detail: "Microcontroller development platform",
    category: "Development Board",
  },
  {
    icon: "⚡",
    name: "TM4C123G Launchpad",
    detail: "Embedded systems development board",
    category: "Development Board",
  },
  {
    icon: "📡",
    name: "ESP32 & ESP8266",
    detail: "Wi-Fi and IoT development boards",
    category: "Development Board",
  },
  {
    icon: "🔧",
    name: "Arduino UNO",
    detail: "Microcontroller prototyping platform",
    category: "Development Board",
  },
  {
    icon: "🧭",
    name: "Sensors",
    detail: "Gyro Sensor, Colour Sensor, RF Transceiver",
    category: "Sensors & Modules",
  },
  {
    icon: "⚙️",
    name: "Servomotors",
    detail: "Actuation and motion control",
    category: "Actuators",
  },
  {
    icon: "📶",
    name: "XBee Pro",
    detail: "Wireless communication module",
    category: "Communication",
  },
  {
    icon: "🧩",
    name: "Other Accessories",
    detail: "Additional tools and electronic components",
    category: "Accessories",
  },
];

const software = [
  {
    icon: "📐",
    name: "SolidWorks",
    detail: "3D CAD design and mechanical modelling",
    license: "Licensed",
  },
  {
    icon: "📊",
    name: "MATLAB - Simulink",
    detail: "Numerical computing, modelling and simulation",
    license: "Licensed",
  },
  {
    icon: "🔬",
    name: "Proteus",
    detail: "Electronic circuit design and simulation",
    license: "Licensed",
  },
  {
    icon: "🤖",
    name: "ROS",
    detail: "Robot Operating System for robotics development",
    license: "Open Source",
  },
  {
    icon: "🌐",
    name: "CoppeliaSim",
    detail: "Robotics simulation and virtual experimentation",
    license: "Open Source",
  },
  {
    icon: "🐍",
    name: "Python",
    detail: "Programming, automation and prototyping",
    license: "Open Source",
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
    transition: { staggerChildren: 0.08 },
  },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-2xl"
    >
      <p className="text-xs sm:text-sm uppercase tracking-[0.22em] font-bold text-orange-600">
        {eyebrow}
      </p>

      <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
        {title}
      </h2>

      <p className="mt-4 text-base leading-8 text-slate-500">
        {description}
      </p>
    </motion.div>
  );
}

function FacilityCard({ item, index }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -5 }}
      className="group relative bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 hover:border-orange-300 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-orange-50 text-2xl group-hover:bg-orange-100 transition-colors">
          {item.icon}
        </div>

        <span className="text-xs font-bold text-slate-300">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-bold text-slate-900">
        {item.name}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500 min-h-[48px]">
        {item.detail}
      </p>

      <div className="mt-5 pt-4 border-t border-slate-100">
        <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">
          {item.category}
        </span>
      </div>
    </motion.article>
  );
}

function SoftwareCard({ item, index }) {
  const licensed = item.license === "Licensed";

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -5 }}
      className="group bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 hover:border-orange-300 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-orange-50 text-2xl group-hover:bg-orange-100 transition-colors">
          {item.icon}
        </div>

        <span
          className={`text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full ${
            licensed
              ? "bg-blue-50 text-blue-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {item.license}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-bold text-slate-900">
        {item.name}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500 min-h-[48px]">
        {item.detail}
      </p>

      <div className="mt-5 pt-4 border-t border-slate-100">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Software & Tools
        </span>
      </div>
    </motion.article>
  );
}

const Facilities = () => {
  return (
    <main className="bg-slate-50 min-h-screen font-sans overflow-hidden">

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
              Lab <span className="text-orange-400">Facilities.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-slate-300 text-lg sm:text-xl leading-9 max-w-2xl"
            >
              Explore the hardware, electronic components, development
              platforms, and software tools available at our lab to support
              practical learning and engineering experimentation.
            </motion.p>
          </motion.div>
        </div>

        <div className="h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-transparent" />
      </section>

      {/* QUICK OVERVIEW */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {[
            {
              value: "10",
              label: "Hardware & Equipment",
              icon: "⚙️",
            },
            {
              value: "05",
              label: "Development Boards",
              icon: "🔌",
            },
            {
              value: "06",
              label: "Software Tools",
              icon: "💻",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-900/5 p-5 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{stat.icon}</span>
                <span className="text-3xl sm:text-4xl font-extrabold text-orange-500">
                  {stat.value}
                </span>
              </div>
              <p className="mt-3 text-xs sm:text-sm font-semibold text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}
          <p className="col-span-2 md:col-span-3 text-xs text-slate-400">
            Counts represent the listed facility categories and items on this page.
          </p>
        </div>
      </section>

      {/* HARDWARE SECTION */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-24 pb-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <SectionHeading
            eyebrow="Physical Infrastructure"
            title="Equipment & Hardware"
            description="Explore the physical components and development platforms that support hands-on experimentation, prototyping, and robotics."
          />

          <span className="hidden md:block text-6xl font-black text-slate-200">
            01
          </span>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {hardware.map((item, index) => (
            <FacilityCard
              key={item.name}
              item={item}
              index={index}
            />
          ))}
        </motion.div>
      </section>

      {/* DEVELOPMENT BOARDS NOTE */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <div className="relative overflow-hidden bg-slate-950 rounded-3xl p-7 sm:p-10">
          <div className="absolute right-0 top-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[90px]" />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-7">
            <div className="max-w-2xl">
              <p className="text-orange-400 text-xs font-bold uppercase tracking-[0.2em]">
                Development Platforms
              </p>

              <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
                From microcontrollers to connected systems.
              </h3>

              <p className="mt-4 text-slate-400 leading-8">
                Our collection of development boards provides opportunities
                to explore embedded systems, electronics, wireless
                communication, and IoT-based experimentation.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 max-w-sm">
              {[
                "Raspberry Pi",
                "STM32",
                "TM4C123G",
                "ESP32",
                "Arduino",
              ].map((board) => (
                <span
                  key={board}
                  className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-sm text-slate-200"
                >
                  {board}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOFTWARE SECTION */}
      <section className="bg-white border-y border-slate-100 py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
            <SectionHeading
              eyebrow="Digital Infrastructure"
              title="Available Software"
              description="A collection of design, simulation, programming, and robotics tools that help students develop and test their engineering ideas."
            />

            <span className="hidden md:block text-6xl font-black text-slate-100">
              02
            </span>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {software.map((item, index) => (
              <SoftwareCard
                key={item.name}
                item={item}
                index={index}
              />
            ))}
          </motion.div>

          {/* LICENSE LEGEND */}
          <div className="mt-10 flex flex-wrap gap-5 items-center">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">
              License information
            </span>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-sm text-slate-600">Licensed Software</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-sm text-slate-600">Open Source Software</span>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="w-12 h-1 bg-orange-500 rounded-full mx-auto" />

          <h2 className="mt-8 text-3xl sm:text-4xl font-bold text-slate-950">
            Learn by building. Grow by experimenting.
          </h2>

          <p className="mt-5 text-slate-500 text-base sm:text-lg leading-8">
            These facilities provide a foundation for students to explore
            engineering concepts, develop practical skills, and work towards
            innovative solutions.
          </p>

          <p className="mt-7 text-orange-600 font-bold tracking-wide">
            E-Yantra Lab · GEC Kishanganj
          </p>
        </motion.div>
      </section>

    </main>
  );
};

export default Facilities;
