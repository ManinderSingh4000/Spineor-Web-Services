import React, { useState } from "react";
import Phone_Freq from "../operational/phone";
import { Link } from "react-router-dom";

const strategies = [
  "set clear career goals.",
  "tailor your cv for each role.",
  "optimise your linkedin profile.",
  "build a structured job search plan.",
  "leverage your professional network.",
  "prepare strategically for interviews.",
  "follow up professionally after applying.",
  "stay organised in your job search.",
  "overcome skill and qualification barriers.",
  "maintain a positive mindset and consistent habits.",
];

const readAlso = [
  {
    title: "how to tell if it's the time to find a new job.",
    content:
      "Feeling stagnant or undervalued? Key signs include lack of growth opportunities, poor work culture, below-market pay, and persistent disengagement from your role.",
  },
  {
    title: "how to find a job.",
    content:
      "Start with a clear goal, polish your resume, activate your network, apply through multiple channels, and follow up promptly. Consistency and preparation are your biggest assets.",
  },
  {
    title: "why you should work with a specialist.",
    content:
      "Recruitment specialists give you access to exclusive roles, honest market feedback, and guided interview prep — significantly improving your chances of landing the right position faster.",
  },
];

const latestUpdates = [
  {
    title: "how to talk to your community, friends and family about losing your job.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=260&fit=crop",
    date: "01 april 2025",
  },
  {
    title: "what you should be aware of regarding performance targets for remote work.",
    image: "https://images.unsplash.com/photo-1552581234-26160f608093?w=400&h=260&fit=crop",
    date: "11 june 2025",
  },
  {
    title: "the office vs remote work — which is better?",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=260&fit=crop",
    date: "27 july 2025",
  },
  {
    title: "what are your responsibilities as an employee who works from home?",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=260&fit=crop",
    date: "03 september 2025",
  },
  {
    title: "how to have healthy boundaries between home and remote work.",
    image: "https://images.unsplash.com/photo-1565945887714-d5139f4eb0ce?w=400&h=260&fit=crop",
    date: "12 october 2025",
  },
  {
    title: "how to make the most of a video job interview.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=260&fit=crop",
    date: "27 february 2026",
  },
];

const Job_Search_Advice_ = () => {
  const [openStrategy, setOpenStrategy] = useState(null);
  const [openReadAlso, setOpenReadAlso] = useState(null);

  return (
    <div className="w-full flex flex-col bg-[#f3f3f1]">

      {/* ── HERO ── */}
      <section className="bg-[#0b1f4d] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <p className="text-sm text-gray-300 mb-2">career advice.</p>
              <h1 className="text-[40px] md:text-[60px] tracking-[-3px] leading-[44px] md:leading-[64px] font-light">
                learn more about:
                <br />
                <span className="font-semibold inline-flex items-end gap-2">
                  job search strategy
                  <svg
                    className="w-7 h-7 mb-1 text-[#00d7ff]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </h1>
              <p className="text-base text-gray-300 mt-5 max-w-md leading-relaxed">
                discover how to navigate your job search with confidence and land the role you deserve.
              </p>
            </div>

            {/* Ring / Search SVG */}
            <div className="justify-self-center md:justify-self-end">
              <svg viewBox="0 0 200 200" className="w-40 h-40 md:w-56 md:h-56" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Outer dashed ring */}
                <circle cx="100" cy="100" r="88" stroke="#2175D9" strokeWidth="2.5" strokeDasharray="10 7" />
                {/* Middle ring */}
                <circle cx="100" cy="100" r="64" stroke="#7AACE8" strokeWidth="1.5" strokeDasharray="6 5" />
                {/* Progress arc */}
                <circle cx="100" cy="100" r="44" stroke="#00D7FF" strokeWidth="9"
                  strokeLinecap="round" strokeDasharray="70 207" strokeDashoffset="-20" />
                <circle cx="100" cy="100" r="44" stroke="#1a3a6e" strokeWidth="1.5" />
                {/* Inner circle */}
                <circle cx="100" cy="100" r="26" fill="#1e3a6e" />
                {/* Magnifier icon */}
                <circle cx="97" cy="97" r="10" stroke="#00D7FF" strokeWidth="2.5" />
                <line x1="104" y1="104" x2="112" y2="112" stroke="#00D7FF" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOP 10 STRATEGIES ACCORDION ── */}
      <section className="bg-white py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10">
          <div>
            <h2 className="text-[26px] md:text-[32px] leading-tight tracking-[-1px] text-[#0f1941]">
              top 10 job search
              <br />
              strategies for
              <br />
              success.
            </h2>
          </div>
          <div className="space-y-0">
            {strategies.map((tip, index) => (
              <div key={index}>
                <button
                  onClick={() => setOpenStrategy(openStrategy === index ? null : index)}
                  className="w-full flex items-center justify-between py-[14px] border-b border-[#e5e7eb] text-left"
                >
                  <p className="text-[14px] text-[#334155]">
                    {index + 1}. {tip}
                  </p>
                  <span
                    className={`text-gray-400 text-lg ml-4 flex-shrink-0 transition-transform duration-200 ${
                      openStrategy === index ? "rotate-180" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>
                {openStrategy === index && (
                  <div className="bg-[#f8fafc] px-4 py-3 text-sm text-[#475569] border-b border-[#e5e7eb] leading-relaxed">
                    Taking a structured approach to this strategy dramatically improves your chances. Be consistent, track your progress, and adapt based on feedback from recruiters and hiring managers.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL-WIDTH BANNER IMAGE WITH OVERLAY ── */}
      <section className="relative overflow-hidden h-[360px] md:h-[440px]">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&h=500&fit=crop"
          alt="job hunting journey"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#0b1f4d] opacity-50" />
        {/* Text overlay */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 lg:px-5 w-full">
            <p className="text-white text-[28px] md:text-[44px] tracking-[-2px] leading-[34px] md:leading-[48px] font-light">
              the hardest part
              <br />
              about
            </p>
            <div className="mt-2 inline-block bg-[#2175D9] px-4 py-2 rounded">
              <p className="text-white text-[28px] md:text-[44px] tracking-[-2px] leading-tight font-semibold">
                job hunting.
              </p>
            </div>
            <div className="mt-6">
              
            </div>
          </div>
        </div>
      </section>

      {/* ── JOB SEARCH STRATEGY — READ ALSO ── */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-10 items-start">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#6b7280] font-semibold mb-1">
              job search strategy.
            </p>
            <p className="text-[11px] uppercase tracking-widest text-[#6b7280]">read also</p>
          </div>
          <div className="space-y-0">
            {readAlso.map((item, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenReadAlso(openReadAlso === i ? null : i)}
                  className="w-full flex items-center justify-between py-4 border-b border-[#d1d5db] text-left"
                >
                  <span className="text-[14px] text-[#0f1941]">{item.title}</span>
                  <span
                    className={`text-gray-400 ml-4 flex-shrink-0 transition-transform duration-200 ${
                      openReadAlso === i ? "rotate-180" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>
                {openReadAlso === i && (
                  <div className="bg-white px-4 py-4 text-sm text-[#475569] border-b border-[#d1d5db] leading-relaxed">
                    {item.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LATEST UPDATES ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[34px] md:text-[44px] tracking-[-2px] leading-[36px] md:leading-[46px] text-[#0f1941]">
              latest updates
            </h3>
            <button className="text-[#0f1941] text-sm underline underline-offset-4 hover:text-[#2175d9] transition-colors">
              see all articles
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {latestUpdates.map((item) => (
              <article key={item.title} className="cursor-pointer group">
                <div className="overflow-hidden rounded-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-36 md:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">{item.date}</p>
                <p className="text-sm text-[#0f1941] mt-1 leading-5 group-hover:text-[#2175d9] transition-colors">
                  {item.title}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-[38px] md:text-[56px] tracking-[-2px] leading-[42px] md:leading-[58px] text-[#0f1941]">
              get in touch or
              <br />
              search our jobs.
            </h3>
            <button className="h-[52px] mt-8 min-w-[130px] text-base px-6 border border-[#9ca3af] bg-white text-[#0f1941] hover:bg-[#f8fafc] rounded transition-colors">
              <Link to="/contact"> 
              contact us </Link> </button>
          </div>
          <div className="justify-self-center md:justify-self-end">
            <Phone_Freq />
          </div>
        </div>
      </section>

    </div>
  );
};

export default Job_Search_Advice_;
