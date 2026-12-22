
import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    name: "Robotic Arm (Prototype)",
    img: "/image/5.jpg",
    team: [
      "Kamal Deep Raj",
      "Ashish Kumar Singh",
      "Modassir Zahid",
      "Radhika Kumari",
      "Khushnandan Kumar",
    ],
    category: "Robotics",
  },
  {
    name: "Biometric Data on Website",
    img: "/image/1.jpg",
    team: [
      "Akshay Kuamr",
      "Kunal Kuamr",
      "Alisha Kumari",
      "Ritu Kumari",
      "Mahima Kumari",
    ],
    category: "Web Development",
  },
  {
    name: "Intelligent Street Lighting System",
    img: "/image/3.jpg",
    team: [
      "Hrithik Raj",
      "Aryan Kumar",
      "Aparna Kumari",
      "Komal Poddar",
    ],
    category: "IoT & Automation",
  },
  {
    name: "Smart Dustbin",
    img: "/image/2.jpg",
    team: [
      "Shahid Munir",
      "Ankita Kumari",
      "Sweta Singh",
      "Jyotsna",
    ],
    category: "Smart Systems",
  },
  {
    name: "Robo Car (Protype)",
    img: "",
    team: [],
    category: "Robotics",
  },
  {
    name: "Smart Agriculture Prototype",
    img: "",
    team: [],
    category: "Agriculture & IoT",
  },
  {
    name: "Hexapod (Mathematical Modelling, Simulation, Prototype)",
    img: "",
    team: [],
    category: "Robotics & Simulation",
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
    transition: { staggerChildren: 0.12 },
  },
};

const ProjectCard = ({ project, index }) => {
  return (
    <motion.article
      variants={fadeUp}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-900/10"
    >
      {/* Project image */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        {project.img ? (
          <img
            src={project.img}
            alt={project.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
            <span className="text-5xl">
              {index === 4 ? "🚗" : index === 5 ? "🌱" : "🦾"}
            </span>
            <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-orange-300">
              Image coming soon
            </span>
          </div>
        )}

        <div className="absolute left-4 top-4">
          <span className="rounded-full border border-white/20 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
            {project.category}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/50 to-transparent" />
      </div>

      {/* Project details */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-orange-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
            Ongoing Project
          </span>
        </div>

        <h3 className="mb-5 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-orange-600">
          {project.name}
        </h3>

        <div className="mt-auto border-t border-slate-100 pt-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Project Team
            </h4>
            {project.team.length > 0 && (
              <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700">
                {project.team.length} Members
              </span>
            )}
          </div>

          {project.team.length > 0 ? (
            <ul className="grid grid-cols-1 gap-x-3 gap-y-2 sm:grid-cols-2">
              {project.team.map((member, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2 text-sm text-slate-600"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                    {member.charAt(0)}
                  </span>
                  <span>{member}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm italic text-slate-400">
              Team details will be updated soon.
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const OnGoing = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-slate-950 px-6 pb-20 pt-24 text-white">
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

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
            <span className="h-2 w-2 rounded-full bg-orange-400" />
            Innovation in Progress
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Ongoing <span className="text-orange-500">Projects</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Explore the innovative projects being developed by students at
            the e-Yantra Lab, GEC Kishanganj. From robotics to smart systems,
            ideas are taking shape through hands-on engineering.
          </p>

          <div className="mx-auto mt-9 h-1 w-24 rounded-full bg-gradient-to-r from-orange-400 to-orange-600" />
        </div>
      </section>

      {/* Project overview */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:grid-cols-3 sm:p-7">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-slate-900">
              {projects.length}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:text-sm">
              Projects
            </p>
          </div>

          <div className="border-l border-slate-200 text-center">
            <p className="text-3xl font-extrabold text-orange-600">04</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:text-sm">
              Teams Listed
            </p>
          </div>

          <div className="col-span-2 border-t border-slate-200 pt-4 text-center sm:col-span-1 sm:border-l sm:border-t-0 sm:pt-0">
            <p className="text-3xl font-extrabold text-slate-900">03</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:text-sm">
              Project Areas
            </p>
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Student Innovation
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Projects in Development
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Discover what our student teams are building, experimenting
              with, and bringing to life.
            </p>
          </div>

          <span className="w-fit rounded-full bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
            {projects.length} Projects
          </span>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((proj, index) => (
            <ProjectCard
              key={proj.name}
              project={proj}
              index={index}
            />
          ))}
        </motion.div>
      </section>

      {/* Closing section */}
      <section className="px-6 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 px-7 py-12 text-center text-white sm:px-12">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative">
            <span className="text-4xl">💡</span>
            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
              Turning Ideas into Reality
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
              Every project is an opportunity to experiment, collaborate,
              solve real-world problems, and develop practical engineering
              skills.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OnGoing;
