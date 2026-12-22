
import React, { useMemo, useState } from "react";

const participants24 = [
  { name: "Nishant Kumar", roll: "22104142908", branch: "ECE", email: "nishantraj8340@gmail.com" },
  { name: "Md Nafees Alam", roll: "21104142006", branch: "ECE", email: "nafeesalam281@gmail.com" },
  { name: "Kajal Kumari", roll: "22104142901", branch: "ECE", email: "kajalkumariwrs2567@gmail.com" },
  { name: "Prince Kumar", roll: "21104142004", branch: "ECE", email: "princekm2003@gmail.com" },
  { name: "Gautam Kumar", roll: "22104142903", branch: "ECE", email: "gautam.ece104@gmail.com" },
  { name: "Nidhi Ranjan", roll: "22104142924", branch: "ECE", email: "nidhisingh020406@gmail.com" },
  { name: "Abhishek Kumar", roll: "21104142003", branch: "ECE", email: "abhishekkr14apk@gmail.com" },
  { name: "Md Faiyaz Alam", roll: "23104142904", branch: "ECE", email: "alamfaiyaz469@gmail.com" },
  { name: "Md. Zaid Hashmi", roll: "23104142908", branch: "ECE", email: "hashmibhai4756@gmail.com" },
  { name: "Nitu Kumari", roll: "23104142910", branch: "ECE", email: "nitukumari28102002@gmail.com" },
  { name: "Krishna Kumari", roll: "23104142903", branch: "ECE", email: "krishnavinod819@gmail.com" },
  { name: "Kavita Bharti", roll: "23104142907", branch: "ECE", email: "kavitabharti0112245@gmail.com" },
  { name: "Sapna Kumari", roll: "23104142905", branch: "ECE", email: " kumarisapna71399@gmail.com " },
  { name: "Shyam Mishra ", roll: "23157142018", branch: "CSE(AI/ML)", email: "shyamkumarmishra1234@gmail.com" },
  { name: "Shaili Kumari", roll: "23157142026", branch: "CSE(AI&ML)", email: "shailikumari60@gmail.com" },
  { name: "Nidhi Rani", roll: "22104142001", branch: "ECE", email: "nidhirani07032003@gmail.com" },
  { name: "Akshay Kumar", roll: "24520", branch: "CSE", email: "akshayrishu4@gmail.com" },
  { name: "Kunal Kumar", roll: "24619", branch: "CSE(AI/ML)", email: "kingkunalkumar9@gmail.com" },
  { name: "Alisha Kumari", roll: "24545", branch: "CSE", email: "alishakumari75329@gmail.com" },
  { name: "Mahima Kumari", roll: "24508", branch: "CSE", email: "mahimabgp870@gmail.com" },
  { name: "Ritu Kumari", roll: "24535", branch: "CSE", email: "ritukumari552006@gmail.com" },
  { name: "Gulshan Kumar", roll: "24514", branch: "CSE", email: "gk5120909@gmail.com" },
  { name: "Kamal Deep Raj", roll: "24604", branch: "CSE(AI/ML)", email: "kamaldeepraj90600@gmail.com" },
  { name: "Modassir Zahid", roll: "24612", branch: "CSE(AI/ML)", email: "modassirz1326@gmail.com" },
  { name: "Ashish Kr. Singh", roll: "24601", branch: "CSE(AI/ML)", email: "ashishofficial2789@gmail.com" },
  { name: "Khushnandan Kumar", roll: "24622", branch: "CSE(AI/ML)", email: "khushnandan2k24@gmail.com" },
  { name: "Radhika Kumari", roll: "24651", branch: "CSE(AI/ML)", email: "radhikaraj845411@gmail.com" },
  { name: "Jyotsna", roll: "24646", branch: "CSE(AI/ML)", email: "jyotsna558@gmail.com" },
  { name: "Shahid Munir", roll: "24621", branch: "CSE(AI/ML)", email: "shahidmunir9631@gmail.com" },
  { name: "Sweta Singh", roll: "24638", branch: "CSE(AI/ML)", email: "swetasingh0229@gmail.com" },
  { name: "Ankita Kumari", roll: "24645", branch: "CSE(AI/ML)", email: "kumariankitasingh954@gmail.com" },
  { name: "Hrithik Raj", roll: "24608", branch: "CSE(AI/ML)", email: "hrithikraj6400@gmail.com" },
  { name: "Aryan Kumar", roll: "24630", branch: "CSE(AI/ML)", email: "aryankumar20092004@gmail.com" },
  { name: "Aparna Sinha", roll: "24648", branch: "CSE(AI/ML)", email: "aparnasinha106@gamil.com" },
  { name: "Komal", roll: "24631", branch: "CSE(AI/ML)", email: "kr5636207@gmail.com" },
  { name: "Pragati Kumari", roll: "24633", branch: "CSE(AI/ML)", email: "pragatisingh9939@gmail.com" },
];

const getBranch = (branch) => {
  const value = branch.toUpperCase().replace(/\s/g, "");

  if (value === "ECE") return "ECE";
  if (value.includes("AI")) return "CSE (AI/ML)";
  return "CSE";
};

const Participants = () => {
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");

  const branchCounts = useMemo(() => {
    return participants24.reduce(
      (counts, participant) => {
        const branch = getBranch(participant.branch);
        counts[branch] = (counts[branch] || 0) + 1;
        return counts;
      },
      {}
    );
  }, []);

  const filteredParticipants = useMemo(() => {
    const query = search.trim().toLowerCase();

    return participants24
      .filter((participant) => {
        const matchesSearch =
          participant.name.toLowerCase().includes(query) ||
          participant.roll.toLowerCase().includes(query) ||
          participant.branch.toLowerCase().includes(query) ||
          participant.email.trim().toLowerCase().includes(query);

        const matchesBranch =
          branchFilter === "All" ||
          getBranch(participant.branch) === branchFilter;

        return matchesSearch && matchesBranch;
      })
      .sort((a, b) => {
        return sortOrder === "asc"
          ? a.name.trim().localeCompare(b.name.trim())
          : b.name.trim().localeCompare(a.name.trim());
      });
  }, [search, branchFilter, sortOrder]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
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

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
            <span className="h-2 w-2 rounded-full bg-orange-400" />
            Our Student Community
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Lab <span className="text-orange-500">Participants</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Meet the students associated with the e-Yantra Lab at
            Government Engineering College, Kishanganj. A community
            of learners exploring robotics, engineering, programming,
            and technological innovation.
          </p>

          <div className="mx-auto mt-9 h-1 w-24 rounded-full bg-gradient-to-r from-orange-400 to-orange-600" />
        </div>
      </section>

      {/* Statistics */}
      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:grid-cols-4">
          {[
            {
              value: participants24.length,
              label: "Total Participants",
              color: "text-slate-900",
            },
            {
              value: branchCounts["CSE"] || 0,
              label: "CSE Students",
              color: "text-orange-600",
            },
            {
              value: branchCounts["CSE (AI/ML)"] || 0,
              label: "CSE (AI/ML) Students",
              color: "text-slate-900",
            },
            {
              value: branchCounts["ECE"] || 0,
              label: "ECE Students",
              color: "text-orange-600",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="text-center"
            >
              <p className={`text-3xl font-extrabold ${item.color}`}>
                {item.value}
              </p>
              <p className="mt-2 text-xs font-semibold text-slate-500 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Directory */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-9">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
            Student Directory
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Explore Participants
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Search and explore the participant list using student names,
            registration numbers, departments, or email addresses.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-[1fr_220px_180px]">
            <div>
              <label
                htmlFor="participant-search"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Search Participants
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                  ⌕
                </span>
                <input
                  id="participant-search"
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, roll number, branch or email..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="branch-filter"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Filter by Branch
              </label>
              <select
                id="branch-filter"
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              >
                <option value="All">All Branches</option>
                <option value="CSE">CSE</option>
                <option value="CSE (AI/ML)">CSE (AI/ML)</option>
                <option value="ECE">ECE</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="sort-order"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Sort By Name
              </label>
              <select
                id="sort-order"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              >
                <option value="asc">A to Z</option>
                <option value="desc">Z to A</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-bold text-slate-900">
                {filteredParticipants.length}
              </span>{" "}
              of {participants24.length} participants
            </p>

            <button
              onClick={() => {
                setSearch("");
                setBranchFilter("All");
                setSortOrder("asc");
              }}
              className="rounded-lg px-4 py-2 text-sm font-bold text-orange-600 transition hover:bg-orange-50"
            >
              Reset Filters ↺
            </button>
          </div>
        </div>

        {/* Participants Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-5 py-4">
            <h3 className="font-bold text-white">
              Participant Records
            </h3>
            <span className="rounded-full bg-orange-500/15 px-3 py-1 text-xs font-bold text-orange-300">
              {filteredParticipants.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-50">
                  {["S.No", "Student Name", "Registration No.", "Branch", "Email Address"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="border-b border-slate-200 px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500"
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {filteredParticipants.length > 0 ? (
                  filteredParticipants.map((participant, index) => (
                    <tr
                      key={participant.roll}
                      className="transition-colors hover:bg-orange-50/50"
                    >
                      <td className="border-b border-slate-100 px-5 py-4 text-sm font-semibold text-slate-400">
                        {index + 1}
                      </td>

                      <td className="border-b border-slate-100 px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                            {participant.name.trim().charAt(0)}
                          </div>
                          <span className="whitespace-nowrap text-sm font-semibold text-slate-800">
                            {participant.name.trim()}
                          </span>
                        </div>
                      </td>

                      <td className="border-b border-slate-100 px-5 py-4">
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-600">
                          {participant.roll}
                        </span>
                      </td>

                      <td className="border-b border-slate-100 px-5 py-4">
                        <span className="whitespace-nowrap rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-700">
                          {getBranch(participant.branch)}
                        </span>
                      </td>

                      <td className="border-b border-slate-100 px-5 py-4">
                        <a
                          href={`mailto:${participant.email.trim()}`}
                          className="whitespace-nowrap text-sm text-slate-600 transition hover:text-orange-600 hover:underline"
                        >
                          {participant.email.trim()}
                        </a>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-5 py-16 text-center">
                      <div className="text-4xl">🔍</div>
                      <h3 className="mt-4 font-bold text-slate-800">
                        No participants found
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        Try changing your search or branch filter.
                      </p>
                      <button
                        onClick={() => {
                          setSearch("");
                          setBranchFilter("All");
                        }}
                        className="mt-4 font-bold text-orange-600 hover:underline"
                      >
                        Clear Search
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 bg-slate-50 px-5 py-4">
            <p className="text-xs text-slate-400">
              Participant information is displayed as provided in the
              original records.
            </p>
          </div>
        </div>
      </section>

      {/* Closing section */}
      <section className="px-6 pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 px-7 py-12 text-center text-white sm:px-12">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative">
            <span className="text-4xl">🎓</span>
            <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
              A Community of Future Innovators
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
              Every participant brings curiosity, creativity, and a
              willingness to learn. Together, students contribute to a
              growing culture of engineering and innovation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Participants;
