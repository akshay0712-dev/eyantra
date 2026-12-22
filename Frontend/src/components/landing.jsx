import React, { useState } from "react";
import { motion } from "framer-motion";

const trainingAreas = [
  { icon: "🖨️", title: "3D Printing", desc: "Transform digital designs into physical objects.", tag: "Manufacturing" },
  { icon: "🌾", title: "Agriculture", desc: "Explore smart farming and automation technologies.", tag: "Innovation" },
  { icon: "🎨", title: "Blender & 3D", desc: "Create 3D models, designs and digital environments.", tag: "Design" },
  { icon: "🚁", title: "Drone Technology", desc: "Learn aerial robotics, control and navigation.", tag: "Robotics" },
  { icon: "⚡", title: "Embedded Systems", desc: "Build intelligent systems using microcontrollers.", tag: "Electronics" },
  { icon: "👁️", title: "Image Processing", desc: "Make machines interpret and understand images.", tag: "Computer Vision" },
  { icon: "🌐", title: "Internet of Things", desc: "Connect devices and build smart solutions.", tag: "Connectivity" },
  { icon: "🧠", title: "Machine Learning", desc: "Build intelligent systems that learn from data.", tag: "Artificial Intelligence" },
  { icon: "🐍", title: "Python", desc: "Develop applications, automation and intelligent tools.", tag: "Programming" },
  { icon: "🤖", title: "ROS 2", desc: "Explore the software framework powering modern robots.", tag: "Robotics" },
  { icon: "🕹️", title: "Gazebo", desc: "Simulate robots and test them in virtual environments.", tag: "Simulation" },
  { icon: "🔌", title: "FPGA", desc: "Discover programmable hardware and digital systems.", tag: "Hardware" },
];

const features = [
  {
    icon: "🚀",
    title: "Project-Based Learning",
    desc: "Turn theoretical concepts into practical projects and working prototypes.",
  },
  {
    icon: "🏆",
    title: "Learn While You Compete",
    desc: "Participate in challenges and competitions that push your technical abilities.",
  },
  {
    icon: "👨‍🏫",
    title: "Expert Mentorship",
    desc: "Learn and grow with guidance from coordinators and experienced mentors.",
  },
  {
    icon: "💡",
    title: "Real-World Problem Solving",
    desc: "Develop engineering solutions for challenges beyond the classroom.",
  },
  {
    icon: "🛠️",
    title: "Hands-On Experience",
    desc: "Experiment with hardware, sensors, electronics and engineering tools.",
  },
  {
    icon: "🤝",
    title: "Collaborative Learning",
    desc: "Work with students across disciplines and develop teamwork skills.",
  },
  {
    icon: "📈",
    title: "Career Development",
    desc: "Build practical skills that prepare you for future engineering opportunities.",
  },
  {
    icon: "🌟",
    title: "Startup Mindset",
    desc: "Turn innovative ideas into prototypes and explore entrepreneurial thinking.",
  },
];

const stats = [
  { value: "12+", label: "Technology Domains" },
  { value: "3", label: "Engineering Disciplines" },
  { value: "∞", label: "Ideas to Explore" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const SectionHeading = ({ eyebrow, title, description, light = false }) => (
  <div className="max-w-2xl mx-auto text-center mb-14">
    <p className="text-orange-500 uppercase tracking-[0.25em] text-xs font-bold mb-4">
      {eyebrow}
    </p>
    <h2
      className={`text-3xl md:text-5xl font-extrabold tracking-tight ${
        light ? "text-white" : "text-slate-900"
      }`}
    >
      {title}
    </h2>
    {description && (
      <p className={`mt-5 text-base md:text-lg leading-relaxed ${
        light ? "text-slate-400" : "text-slate-500"
      }`}>
        {description}
      </p>
    )}
    <div className="w-16 h-1 bg-orange-500 mx-auto mt-7 rounded-full" />
  </div>
);

const ImageWithFallback = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    className={className}
    onError={(e) => {
      e.currentTarget.style.display = "none";
    }}
  />
);

const Landing = () => {

  return (
    <main className="bg-white text-slate-900 overflow-hidden">

      {/* HERO */}
      <section id="home" className="relative min-h-[680px] lg:min-h-[760px] bg-slate-950 flex items-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="./image/Banner.jpg"
            alt="e-Yantra GEC Kishanganj"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

        <div className="absolute top-20 right-10 w-72 h-72 bg-orange-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-28 w-full grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 text-orange-400 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-8">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              Innovation · Technology · Robotics
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.08] tracking-tight">
              Imagine.
              <br />
              <span className="text-orange-500">Innovate.</span>
              <br />
              Engineer.
            </h1>

            <p className="mt-8 max-w-xl text-slate-300 text-lg md:text-xl leading-relaxed">
              Welcome to the e-Yantra Lab at Government Engineering College,
              Kishanganj — where engineering knowledge meets hands-on
              innovation and ideas become reality.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="/onGoingProjects"
                className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-xl font-bold transition shadow-xl shadow-orange-500/20"
              >
                Discover Our Lab →
              </a>
              <a
                href="/facilities"
                className="border border-white/25 hover:border-orange-500 text-white px-7 py-4 rounded-xl font-bold transition"
              >
                Explore Technologies
              </a>
            </div>

            <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <h3 className="text-3xl font-extrabold text-orange-500">
                    {stat.value}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-4 rounded-full border border-orange-500/20 animate-[spin_30s_linear_infinite]" />
              <div className="absolute inset-12 rounded-full border border-dashed border-orange-500/30 animate-[spin_25s_linear_infinite_reverse]" />
              <div className="absolute inset-20 rounded-full bg-orange-500/10 blur-3xl" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-[3rem] border border-orange-500/30 bg-slate-900/80 backdrop-blur-xl shadow-2xl shadow-orange-500/10 flex flex-col items-center justify-center rotate-3">
                  <span className="text-8xl">🤖</span>
                  <h3 className="text-white text-2xl font-black mt-5">e-Yantra</h3>
                  <p className="text-orange-400 text-xs tracking-[0.3em] mt-2">BUILD THE FUTURE</p>
                </div>
              </div>

              <div className="absolute top-12 right-2 bg-slate-900 border border-white/10 p-4 rounded-2xl shadow-xl">
                <span className="text-3xl">⚙️</span>
              </div>
              <div className="absolute bottom-16 left-0 bg-slate-900 border border-white/10 p-4 rounded-2xl shadow-xl">
                <span className="text-3xl">💡</span>
              </div>
              <div className="absolute bottom-8 right-6 bg-slate-900 border border-white/10 p-4 rounded-2xl shadow-xl">
                <span className="text-3xl">🧠</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Get to know us"
            title="Where Ideas Meet Engineering"
            description="A collaborative space for students to explore technology, experiment with engineering concepts and create innovative solutions."
          />

          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4 pt-12">
                <div className="rounded-3xl overflow-hidden shadow-xl h-64 bg-slate-100">
                  <ImageWithFallback
                    src="./image/3.jpg"
                    alt="e-Yantra laboratory"
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                  />
                </div>
                <div className="bg-orange-500 rounded-3xl p-6 text-white">
                  <span className="text-4xl">🔬</span>
                  <h3 className="text-xl font-bold mt-4">Explore</h3>
                  <p className="text-sm text-orange-100 mt-2">Experiment beyond textbooks.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-950 rounded-3xl p-6 text-white">
                  <span className="text-4xl">⚙️</span>
                  <h3 className="text-xl font-bold mt-4">Build</h3>
                  <p className="text-sm text-slate-400 mt-2">Turn ideas into prototypes.</p>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-xl h-72 bg-slate-100">
                  <ImageWithFallback
                    src="./image/2.jpg"
                    alt="Students working in the lab"
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
                Welcome to our laboratory
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mt-4">
                Welcome to e-Yantra Lab at{" "}
                <span className="text-orange-500">GEC Kishanganj!</span>
              </h2>

              <p className="text-slate-500 leading-relaxed mt-6 text-lg">
                The e-Yantra Lab is a hub for interdisciplinary engineering,
                bringing together Electronics, Mechanical and Electrical
                Engineering through practical learning and innovation.
              </p>

              <div className="space-y-6 mt-9">
                {[
                  ["🛠️", "State-of-the-Art Facilities", "Equipped with FDM 3D printers, general-purpose boards, advanced sensors and technical modules to support robotics and engineering projects."],
                  ["📚", "Bridging Theory & Practice", "Apply classroom knowledge to real-world challenges through practical experiments and hands-on projects."],
                  ["🤝", "Innovation & Teamwork", "Collaborate on multidisciplinary projects under the guidance of e-Yantra coordinators."],
                  ["🚀", "Shaping Future Engineers", "Develop technical expertise, creativity and problem-solving skills for the future of engineering."],
                ].map(([icon, title, desc]) => (
                  <div key={title} className="flex gap-4 items-start">
                    <div className="w-12 h-12 shrink-0 bg-orange-50 rounded-xl flex items-center justify-center text-2xl">
                      {icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed mt-1">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-16 rounded-3xl overflow-hidden h-64 md:h-96 bg-slate-100">
            <ImageWithFallback
              src="./image/4.jpg"
              alt="Inside the e-Yantra laboratory"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 md:py-32 bg-slate-950 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 blur-[100px] rounded-full" />

        <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
          <SectionHeading
            eyebrow="The e-Yantra advantage"
            title="More Than Just a Laboratory"
            description="An environment designed to transform curious learners into creative problem solvers and future engineers."
            light
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                whileHover={{ y: -8 }}
                className="group bg-slate-900 border border-white/10 hover:border-orange-500/50 rounded-2xl p-7 transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center text-3xl group-hover:bg-orange-500/20 transition">
                  {feature.icon}
                </div>
                <h3 className="text-white text-lg font-bold mt-7">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mt-3">
                  {feature.desc}
                </p>
                <div className="w-8 h-1 rounded-full bg-orange-500 mt-6 group-hover:w-16 transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING */}
      <section id="training" className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Learn. Experiment. Create."
            title="Explore Our Technology Domains"
            description="Discover a wide range of emerging technologies and develop the skills to engineer tomorrow's solutions."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {trainingAreas.map((area, index) => (
              <motion.div
                key={area.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
                whileHover={{ y: -7 }}
                className="group bg-white border border-slate-200 hover:border-orange-300 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-orange-50 group-hover:bg-orange-100 flex items-center justify-center text-4xl transition">
                    {area.icon}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-orange-500 bg-orange-50 px-3 py-2 rounded-full">
                    {area.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold mt-6 group-hover:text-orange-600 transition">
                  {area.title}
                </h3>
                <p className="text-sm text-slate-500 mt-3 leading-relaxed min-h-[48px]">
                  {area.desc}
                </p>

                <div className="flex items-center justify-between mt-7 pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-400">Technology & Innovation</span>
                  <span className="text-orange-500 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INNOVATION CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="relative bg-orange-500 rounded-[2rem] overflow-hidden p-9 md:p-16">
            <div className="absolute -right-20 -top-32 w-96 h-96 border-[50px] border-white/10 rounded-full" />
            <div className="absolute right-40 -bottom-48 w-96 h-96 border-[40px] border-white/10 rounded-full" />

            <div className="relative z-10 max-w-3xl">
              <p className="text-orange-100 font-bold text-sm uppercase tracking-[0.2em]">
                Your ideas. Your innovation. Your future.
              </p>
              <h2 className="text-4xl md:text-6xl font-black text-white mt-5 leading-tight">
                Don't Just Learn Technology. Create It.
              </h2>
              <p className="text-orange-50 text-lg mt-6 max-w-xl leading-relaxed">
                Explore engineering, experiment with new technologies and
                transform your curiosity into something extraordinary.
              </p>
              <a
                href="#training"
                className="inline-flex mt-9 bg-slate-950 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition"
              >
                Start Exploring →
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Landing;
