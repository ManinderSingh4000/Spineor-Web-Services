import React, { useState } from "react";
import { Link } from "react-router-dom";

/* ── SVGs ── */
const ArrowGraphic = () => (
  <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[260px]">
    <defs>
      <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00c8ff" />
        <stop offset="100%" stopColor="#2175d9" />
      </linearGradient>
    </defs>
    {/* Main boomerang arrow */}
    <path d="M20 140 Q60 20 200 30" stroke="url(#arrowGrad)" strokeWidth="22" strokeLinecap="round" fill="none"/>
    {/* Arrow head */}
    <path d="M178 14 L210 30 L186 52" stroke="url(#arrowGrad)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    {/* Small dot accent */}
    <circle cx="30" cy="130" r="8" fill="#2175d9" opacity="0.5" />
    <circle cx="50" cy="155" r="5" fill="#00c8ff" opacity="0.4" />
  </svg>
);

const GogglesIcon = () => (
  <svg viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-40 h-28">
    <circle cx="55" cy="60" r="38" stroke="#2175d9" strokeWidth="10" />
    <circle cx="55" cy="60" r="20" stroke="#2175d9" strokeWidth="6" />
    <circle cx="125" cy="60" r="38" stroke="#2175d9" strokeWidth="10" />
    <circle cx="125" cy="60" r="20" stroke="#2175d9" strokeWidth="6" />
    <line x1="93" y1="60" x2="95" y2="60" stroke="#2175d9" strokeWidth="8" strokeLinecap="round" />
    <circle cx="55" cy="60" r="8" fill="#2175d9" opacity="0.3" />
    <circle cx="125" cy="60" r="8" fill="#2175d9" opacity="0.3" />
  </svg>
);

const LadderIcon = () => (
  <svg viewBox="0 0 120 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-24 h-48">
    <defs>
      <linearGradient id="ladderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2175d9" />
        <stop offset="100%" stopColor="#00c8ff" />
      </linearGradient>
    </defs>
    {/* Left rail */}
    <line x1="30" y1="20" x2="10" y2="220" stroke="url(#ladderGrad)" strokeWidth="8" strokeLinecap="round"/>
    {/* Right rail */}
    <line x1="90" y1="20" x2="110" y2="220" stroke="url(#ladderGrad)" strokeWidth="8" strokeLinecap="round"/>
    {/* Rungs */}
    {[0, 1, 2, 3, 4].map((i) => (
      <line
        key={i}
        x1={28 - i * 4}
        y1={40 + i * 44}
        x2={92 + i * 4}
        y2={40 + i * 44}
        stroke="url(#ladderGrad)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

/* ── DATA ── */
const learnMoreLinks = [
  { label: "resume tips", href: "/career_advice/resume" },
  { label: "career tips", href: "/career_advice/career-tips" },
  { label: "strategy & planning", href: "/career_advice/job-search" },
  { label: "interview tips", href: "/career_advice/interview" },
];

const shortlistCards = [
  {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    category: "resume",
    title: "application guide.",
    href: "/career_advice/resume",
  },
  {
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80",
    category: "profiles",
    title: "profile & resume tips.",
    href: "/career_advice/profiles",
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    category: "advice",
    title: "career guide.",
    href: "/career_advice/career-tips",
  },
  {
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    category: "interview",
    title: "interview preparation.",
    href: "/career_advice/interview",
  },
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
    category: "toolkit",
    title: "job seeker toolkit.",
    href: "/career_advice/toolkit",
  },
  {
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
    category: "search",
    title: "job search advice.",
    href: "/career_advice/job-search",
  },
];

const categoryLinks = [
  { label: "finance", href: "/for_talent/finance" },
  { label: "engineering", href: "/for_talent/operational/engineering" },
  { label: "information technology", href: "/for_talent/ites" },
  { label: "readily in-demand finance", href: "/for_talent/banking" },
  { label: "ready to find jobs", href: "/jobs" },
  { label: "career advice", href: "/career_advice/career-tips" },
  { label: "salary & finance", href: "/resources/salary-trends" },
  { label: "latest jobs", href: "/jobs" },
];

const knowMoreCards = [
  {
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
    category: "working with heart",
    title: "working with heart.",
    date: "03 august 2024",
    href: "/career_advice/career-tips",
  },
  {
    image: "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?w=600&q=80",
    category: "tell what your skills are",
    title: "tell what your skills are — and get to work.",
    date: "09 june 2025",
    href: "/career_advice/resume",
  },
  {
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80",
    category: "search for a job",
    title: "search for a job with spineor.",
    date: "27 july 2025",
    href: "/career_advice/job-search",
  },
];

const careerForLifeCards = [
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80",
    category: "productivity",
    title: "follow your dream.",
  },
  {
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80",
    category: "advice",
    title: "your interview.",
  },
  {
    image: "https://images.unsplash.com/photo-1560472354-b33ff0ad82a3?w=400&q=80",
    category: "growth",
    title: "achieve goals faster.",
  },
];

/* ── COMPONENT ── */
const Career_Advice_ = () => {
  const [activeLearn, setActiveLearn] = useState(null);

  return (
    <div className="w-full flex flex-col">

      {/* HERO */}
      <section className="bg-[#0b1f4d] text-white py-14 md:py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <p className="text-xs text-gray-400 tracking-widest uppercase mb-3">for talent</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="max-w-xl">
              <h1 className="text-[42px] md:text-[64px] tracking-[-3px] leading-[44px] md:leading-[66px]">
                career advice.
              </h1>
              <p className="text-base text-gray-300 mt-5 max-w-md leading-relaxed">
                Discover expert tips and guidance to help you navigate every stage
                of your career — from writing your first resume to negotiating your
                dream offer.
              </p>
              <div className="flex gap-4 mt-8 flex-wrap">
                <Link to="/jobs">
                  <button className="h-[52px] px-8 border-2 border-white text-white text-base hover:bg-white hover:text-[#0b1f4d] transition rounded">
                    find job vacancies
                  </button>
                </Link>
                <Link to="/career_advice/toolkit">
                  <button className="h-[52px] px-8 border-2 border-white/50 text-white text-base hover:border-white transition rounded">
                    explore
                  </button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <ArrowGraphic />
            </div>
          </div>
        </div>
      </section>

<div className="p-1">
  </div>
    
      {/* JOB SEEKER TOOLKIT */}
      <section className="bg-[#1a56db] text-white py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-lg">
              <h2 className="text-[34px] md:text-[48px] tracking-[-2px] leading-[36px] md:leading-[50px]">
                job seeker toolkit.
              </h2>
              <p className="text-blue-100 text-base mt-4 leading-relaxed">
                Everything you need to navigate your job search — from identifying
                your direction to negotiating your offer — all in one place.
              </p>
              <Link to="/career_advice/toolkit">
                <button className="mt-8 h-[52px] px-8 border-2 border-white text-white text-base hover:bg-white hover:text-[#1a56db] transition rounded">
                  find out more
                </button>
              </Link>
            </div>
            <div className="flex justify-center md:justify-end opacity-90">
              <GogglesIcon />
            </div>
          </div>
        </div>
      </section>

      {/* YOUR SHORTLIST */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[32px] md:text-[44px] tracking-[-2px] leading-[34px] md:leading-[46px] text-[#0f1941]">
              your shortlist.
            </h2>
            <button className="text-sm text-[#0f1941] underline underline-offset-4 hover:text-[#2175d9] transition hidden md:block">
              see all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {shortlistCards.map((card) => (
              <Link key={card.href} to={card.href} className="group block cursor-pointer">
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-40 md:h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-3">{card.category}</p>
                <p className="text-sm text-[#0f1941] mt-1 leading-5 group-hover:text-[#2175d9] transition-colors">
                  {card.title}
                </p>
                <button className="mt-2 text-xs text-[#2175d9] hover:underline">find out more</button>
              </Link>
            ))}
          </div>
        </div>
      </section>

     
      {/* I WANT TO KNOW MORE ABOUT */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[28px] md:text-[38px] tracking-[-1.5px] leading-[32px] md:leading-[42px] text-[#0f1941]">
              I want to know more about.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {knowMoreCards.map((card) => (
              <Link key={card.title} to={card.href} className="group block cursor-pointer">
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-3">{card.category}</p>
                <p className="text-sm text-gray-400 mt-1">{card.date}</p>
                <p className="text-base text-[#0f1941] mt-1 leading-6 group-hover:text-[#2175d9] transition-colors font-medium">
                  {card.title}
                </p>
                <button className="mt-2 text-xs text-[#2175d9] hover:underline">find out more</button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      

      {/* INTERNAL CAREERS AT SPINEOR */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
            <div className="md:order-2">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="internal careers"
                className="object-cover w-full md:w-1/2 right-0 top-0 bottom-0 md:absolute h-full"
              />
            </div>
            <div className="py-12 md:py-[110px] md:pr-10">
              <h2 className="text-[34px] md:text-[50px] tracking-[-2px] leading-[36px] md:leading-[52px] text-[#0f1941]">
                internal careers at spineor.
              </h2>
              <p className="text-base text-gray-600 mt-5 max-w-md leading-relaxed">
                Join our team and help others find their ideal career. At Spineor,
                we believe in developing our own talent — offering real growth,
                meaningful work, and a dynamic team environment.
              </p>
              <button className="mt-8 h-[52px] px-8 border-2 border-[#0f1941] text-[#0f1941] text-base hover:bg-[#0f1941] hover:text-white transition rounded">
                find out more
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LET'S GET IN TOUCH */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-[32px] md:text-[46px] tracking-[-2px] leading-[34px] md:leading-[48px] text-[#0f1941]">
                let's get in touch.
              </h2>
              <p className="text-[#2175d9] text-[22px] md:text-[30px] tracking-[-1px] leading-[26px] md:leading-[34px] mt-3">
                search our jobs or speak to a
                <br />
                consultant to kick start your job
                <br />
                search.
              </p>
              <Link to="/jobs">
                <button className="mt-8 h-[52px] px-8 bg-[#2175d9] text-white text-base hover:bg-[#185ec0] transition rounded">
                  find a job
                </button>
              </Link>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="flex max-w-md w-full">
                <input
                  type="text"
                  placeholder="job title / keyword"
                  className="flex-1 border border-[#cfd4dc] px-4 h-12 text-sm bg-white focus:outline-none focus:border-[#2175d9]"
                />
                <button className="h-12 px-6 bg-[#2175d9] text-white text-sm hover:bg-[#185ec0] transition whitespace-nowrap">
                  search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default Career_Advice_;
