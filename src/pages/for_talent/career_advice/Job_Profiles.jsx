import React, { useState } from "react";
import { Link } from "react-router-dom";

/* ─────────────── DATA ─────────────── */
const profilesByLetter = [
  {
    letter: "A",
    profiles: [
      "accountant", "accounts executive", "accounts manager", "admin executive",
      "admin manager", "area sales manager", "art director", "assembly operator",
      "audit executive", "automation engineer",
    ],
  },
  {
    letter: "B",
    profiles: [
      "back office executive", "bank clerk", "bank manager", "brand manager",
      "business analyst", "business development executive", "business development manager",
      "branch manager", "billing executive",
    ],
  },
  {
    letter: "C",
    profiles: [
      "call center agent", "cashier", "chemical engineer", "civil engineer",
      "content writer", "customer care executive", "customer service manager",
      "compliance officer", "credit analyst", "cloud engineer",
    ],
  },
  {
    letter: "D",
    profiles: [
      "data analyst", "data entry operator", "data scientist", "delivery executive",
      "digital marketing executive", "driver", "design engineer", "dispatch executive",
    ],
  },
  {
    letter: "E",
    profiles: [
      "electrical engineer", "embedded engineer", "event coordinator",
      "executive assistant", "ehs officer", "erp consultant",
    ],
  },
  {
    letter: "F",
    profiles: [
      "factory worker", "field engineer", "field sales executive",
      "finance analyst", "financial advisor", "front desk executive", "fleet manager",
    ],
  },
  {
    letter: "G",
    profiles: [
      "general manager", "graphic designer", "ground staff",
      "graduate engineer trainee", "GIS analyst",
    ],
  },
  {
    letter: "H",
    profiles: [
      "hr executive", "hr manager", "health & safety officer",
      "help desk executive", "hospitality manager", "hse manager",
    ],
  },
  {
    letter: "I",
    profiles: [
      "industrial engineer", "insurance advisor", "IT manager",
      "IT recruiter", "instrumentation engineer", "inventory executive",
    ],
  },
  {
    letter: "J",
    profiles: [
      "java developer", "junior accountant", "junior engineer", "junior analyst",
    ],
  },
  {
    letter: "K",
    profiles: ["key account manager", "knowledge management analyst"],
  },
  {
    letter: "L",
    profiles: [
      "lab technician", "legal advisor", "logistics executive",
      "logistics manager", "learning & development manager",
    ],
  },
  {
    letter: "M",
    profiles: [
      "machine operator", "management trainee", "marketing executive",
      "marketing manager", "mechanical engineer", "medical representative",
      "mis executive", "maintenance engineer",
    ],
  },
  {
    letter: "N",
    profiles: ["network engineer", "nurse", "node.js developer", "new product development engineer"],
  },
  {
    letter: "O",
    profiles: ["office admin", "operations executive", "operations manager", "oracle consultant"],
  },
  {
    letter: "P",
    profiles: [
      "php developer", "plant operator", "process engineer",
      "procurement executive", "production engineer", "project manager",
      "public relations executive", "product manager", "payroll executive",
    ],
  },
  {
    letter: "Q",
    profiles: ["quality analyst", "quality control inspector", "quality engineer", "quantity surveyor"],
  },
  {
    letter: "R",
    profiles: [
      "react developer", "receptionist", "relationship manager",
      "research analyst", "retail executive", "risk analyst",
    ],
  },
  {
    letter: "S",
    profiles: [
      "sales coordinator", "sales executive", "sales manager",
      "security officer", "senior accountant", "site engineer",
      "software developer", "software engineer", "store manager",
      "supply chain analyst", "system administrator",
    ],
  },
  {
    letter: "T",
    profiles: [
      "tax consultant", "team leader", "technical support executive",
      "testing engineer", "talent acquisition specialist", "treasury analyst",
    ],
  },
  {
    letter: "U",
    profiles: ["ui/ux designer", "underwriter", "urban planner"],
  },
  {
    letter: "V",
    profiles: ["vendor manager", "video editor", "validation engineer"],
  },
  {
    letter: "W",
    profiles: ["warehouse executive", "web developer", "welder", "workforce analyst"],
  },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/* ─────────────── COMPONENT ─────────────── */
const Job_Profiles_ = () => {
  const [activeFilter, setActiveFilter] = useState(null);

  const visibleProfiles =
    activeFilter
      ? profilesByLetter.filter((g) => g.letter === activeFilter)
      : profilesByLetter;

  return (
    <div className="w-full flex flex-col bg-[#f3f3f1]">

      {/* ── HERO ── */}
      <section className="bg-[#0b1f4d] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm text-[#00d7ff] mb-3 tracking-widest uppercase">career advice</p>
              <h1 className="text-[38px] md:text-[58px] leading-[42px] md:leading-[62px] tracking-[-3px] font-light">
                explore some of the most
                <br />
                <span className="font-semibold">popular job profiles.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                browse hundreds of job profiles — discover what each role involves, the skills required, and how to break into the field.
              </p>
              <Link to="/jobs">
                <button className="mt-8 h-[52px] px-8 text-base border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors">
                  find a job
                </button>
              </Link>
            </div>

            {/* Decorative SVG */}
            <div className="flex justify-center md:justify-end">
              <svg viewBox="0 0 200 200" className="w-48 h-48 md:w-64 md:h-64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="88" stroke="#2175D9" strokeWidth="2" strokeDasharray="10 8" />
                <circle cx="100" cy="100" r="66" stroke="#7AACE8" strokeWidth="1.5" strokeDasharray="6 6" />
                <circle cx="100" cy="100" r="44" stroke="#00D7FF" strokeWidth="7" strokeLinecap="round"
                  strokeDasharray="55 220" strokeDashoffset="-20" />
                <circle cx="100" cy="100" r="44" stroke="#2175D9" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="22" fill="#2175D9" />
                {/* Briefcase icon */}
                <rect x="90" y="95" width="20" height="14" rx="2" stroke="white" strokeWidth="1.8" fill="none" />
                <path d="M95 95 V92 a5 5 0 0 1 10 0 V95" stroke="white" strokeWidth="1.8" fill="none" />
                <line x1="100" y1="95" x2="100" y2="109" stroke="white" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTRO STRIP ── */}
      <section className="bg-white py-10 px-6 border-b border-[#e5e7eb]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8 items-center">
          <p className="text-[16px] text-[#334155] leading-relaxed max-w-2xl">
            whether you're exploring a career change or stepping into the workforce for the first time, understanding job profiles helps you make informed decisions. use the a–z directory below to browse roles across industries.
          </p>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {["IT & tech", "finance", "engineering", "sales", "hr & admin"].map((tag) => (
              <span
                key={tag}
                className="text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded bg-[#EEF4FF] text-[#2175D9]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── A–Z QUICK NAV ── */}
      <section className="bg-[#f8fafc] py-6 px-6 sticky top-0 z-10 shadow-sm border-b border-[#e5e7eb]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-1.5 items-center">
            <button
              onClick={() => setActiveFilter(null)}
              className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors ${
                !activeFilter
                  ? "bg-[#0b1f4d] text-white"
                  : "text-[#334155] hover:text-[#0b1f4d] hover:bg-[#e5e7eb]"
              }`}
            >
              all
            </button>
            {alphabet.map((letter) => {
              const hasData = profilesByLetter.some((g) => g.letter === letter);
              return (
                <button
                  key={letter}
                  onClick={() => hasData ? setActiveFilter(activeFilter === letter ? null : letter) : null}
                  className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors ${
                    activeFilter === letter
                      ? "bg-[#2175D9] text-white"
                      : hasData
                      ? "text-[#334155] hover:text-[#2175D9] hover:bg-[#EEF4FF]"
                      : "text-[#c0c4cc] cursor-default"
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PROFILES DIRECTORY ── */}
      <section className="py-14 px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {visibleProfiles.map(({ letter, profiles }, groupIndex) => (
            <React.Fragment key={letter}>
              <div>
                {/* Letter Heading */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-[48px] md:text-[64px] font-light tracking-[-3px] text-[#0b1f4d] leading-none">
                    {letter}
                  </span>
                  <div className="flex-1 h-px bg-[#d1d5db]" />
                </div>

                {/* Profiles Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-3">
                  {profiles.map((profile) => (
                    <Link
                      key={profile}
                      to={`/job-profiles/${profile.toLowerCase().replace(/\s+/g, "-").replace(/[/]/g, "-")}`}
                      className="group flex items-center gap-2 text-[14px] text-[#2175D9] hover:text-[#0b1f4d] transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#2175D9] group-hover:bg-[#0b1f4d] flex-shrink-0 transition-colors" />
                      {profile}
                    </Link>
                  ))}
                </div>
              </div>

             
            
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA BANNER ── */}
      <section className="relative overflow-hidden bg-[#0b1f4d]">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
            <div className="py-14 md:py-10 md:py-16 md:pr-10">
              <p className="text-[#00d7ff] text-sm uppercase tracking-widest mb-3">ready to apply?</p>
              <h3 className="text-[32px] md:text-[48px] text-white tracking-[-2px] leading-[36px] md:leading-[52px]">
                your next career move
                <br />
                starts here.
              </h3>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                register with spineor and get matched to roles that fit your profile — from entry-level to senior leadership.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/jobs">
                  <button className="h-[48px] px-7 text-sm bg-[#2175D9] text-white hover:bg-[#175197] rounded transition-colors">
                    find jobs now
                  </button>
                </Link>
                <Link to="/submit-a-resume">
                  <button className="h-[48px] px-7 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors">
                    submit your resume
                  </button>
                </Link>
              </div>
            </div>
            <div className="md:order-2 hidden md:block relative">
              <img
                src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=700&h=440&fit=crop"
                alt="confident professional"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="p-1"> </div>
    </div>
  );
};

export default Job_Profiles_;
