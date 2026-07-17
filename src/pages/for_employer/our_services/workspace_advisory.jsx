import React, { useState } from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "../../for_talent/operational/gps";

/* ─── HERO SVG — person profile with concentric circles ─── */

const AdvisorySVG = () => (
  <svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Outer ring */}
    <circle cx="160" cy="110" r="95" stroke="#2ECAD5" strokeWidth="2.5" opacity="0.35" />
    <circle cx="160" cy="110" r="72" stroke="#2ECAD5" strokeWidth="2"   opacity="0.5"  />
    {/* Inner filled circle */}
    <circle cx="160" cy="110" r="52" fill="#2ECAD5" opacity="0.15" />
    <circle cx="160" cy="110" r="52" stroke="#2ECAD5" strokeWidth="2"   opacity="0.7"  />
    {/* Person — head */}
    <circle cx="160" cy="94"  r="18" fill="#2ECAD5" opacity="0.85" />
    {/* Person — shoulders arc */}
    <path d="M124 140 Q160 122 196 140" stroke="#2ECAD5" strokeWidth="3" fill="none" strokeLinecap="round" />
    {/* Dot accents */}
    <circle cx="68"  cy="60"  r="6" fill="#2ECAD5" opacity="0.4" />
    <circle cx="72"  cy="162" r="4" fill="#2175D9" opacity="0.5" />
    <circle cx="255" cy="80"  r="5" fill="#2175D9" opacity="0.4" />
    <circle cx="248" cy="155" r="4" fill="#2ECAD5" opacity="0.35" />
  </svg>
);

/* ─── ENVELOPE SVG ─── */

const EnvelopeSVG = () => (
  <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-52 h-44">
    <ellipse cx="110" cy="170" rx="72" ry="8" fill="#2175D9" opacity="0.1" />
    <rect x="18" y="38" width="184" height="118" rx="8" fill="white" stroke="#2175D9" strokeWidth="2.5" />
    <polyline points="18,38 110,108 202,38" stroke="#2175D9" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
    <line x1="18"  y1="156" x2="72"  y2="104" stroke="#d1d5db" strokeWidth="1.5" />
    <line x1="202" y1="156" x2="148" y2="104" stroke="#d1d5db" strokeWidth="1.5" />
    <circle cx="110" cy="138" r="22" fill="#2175D9" />
    <line x1="110" y1="127" x2="110" y2="146" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    <polyline points="103,140 110,148 117,140" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── DATA ─── */

const engagementCards = [
  {
    title: "what impacts employee engagement?",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&h=360&fit=crop",
  },
  {
    title: "best practices for improving employee engagement.",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=500&h=360&fit=crop",
  },
  {
    title: "factors that could cause low employee engagement.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=360&fit=crop",
  },
];

const footerCols = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create job alert", "career advice", "salary guide"],
  },
  {
    title: "for employers",
    links: ["workforce advisory", "managed services", "payroll services", "executive search", "contact us"],
  },
  {
    title: "workforce insights",
    links: ["market trends", "employee engagement", "reports", "resources", "case studies"],
  },
  {
    title: "help",
    links: ["contact us", "privacy policy", "terms & conditions", "accessibility", "support"],
  },
];

/* ─── MAIN COMPONENT ─── */

const WorkforceAdvisory = () => {
  const [email, setEmail] = useState("");

  return (
    <div className="w-full flex flex-col">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-[#0b1f4d] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center min-h-[380px] gap-10">
            <div className="py-10 md:py-16 md:py-24 flex flex-col justify-center">
              <p className="text-[#46E673] text-xs uppercase tracking-widest mb-3 font-semibold">
                for employers · our services
              </p>
              <h1 className="text-[40px] md:text-[58px] tracking-[-3px] leading-[44px] md:leading-[62px] font-light">
                workforce <span className="font-semibold">advisory.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                optimise your workforce strategy with expert advisory services that align people, processes and technology to deliver lasting business performance.
              </p>
              <div className="mt-8">
                  <Link to="/for_employer/callback">
                  <button className="h-[50px] px-7 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors">
                    request a callback
                  </button>
                </Link>
              </div>
            </div>
            <div className="hidden md:flex items-center justify-center py-10">
              <div className="w-[280px] h-[220px]">
                <AdvisorySVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <p className="text-[#0f1941] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-light">
            why choose spineor?
          </p>
          <p className="text-[#475569] text-base leading-relaxed">
            our workforce advisory consultants bring deep cross-industry expertise, data-driven insight and a practical approach — helping your organisation attract, retain and develop the talent it needs to thrive in a competitive market while driving measurable business outcomes.
          </p>
        </div>
      </section>

      {/* ── COMPREHENSIVE SPLIT ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[380px]">
        {/* Left — blue */}
        <div className="bg-[#2175D9] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-white/70 text-xs uppercase tracking-widest mb-3 font-semibold">
            our value
          </p>
          <h2 className="text-[28px] md:text-[42px] tracking-[-2px] leading-[32px] md:leading-[46px] mb-5">
            comprehensive workforce advisory services.
          </h2>
          <p className="text-white/80 text-base leading-relaxed mb-8 max-w-md">
            from workforce planning and talent strategy to organisational design and change management, we partner with you to build a resilient, future-ready workforce that gives your business a sustained competitive advantage.
          </p>
            <Link to="/for_employer/callback">
            <button className="h-[50px] px-8 text-sm border-2 border-white text-white hover:bg-white hover:text-[#2175D9] rounded transition-colors w-fit">
              tell me more
            </button>
          </Link>
        </div>
        {/* Right — image */}
        <div className="relative overflow-hidden min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop"
            alt="workforce advisory team"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/10" />
          <div className="absolute top-6 right-6 w-20 h-20 rounded-full border-2 border-white opacity-50" />
          <div className="absolute top-10 right-10 w-9 h-9 rounded-full bg-white opacity-30" />
        </div>
      </section>

      

      {/* ── EMPLOYEE ENGAGEMENT CARDS ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            resources
          </p>
          <h2 className="text-[24px] md:text-[34px] tracking-[-1.5px] leading-[28px] md:leading-[40px] text-[#0f1941] mb-10 max-w-2xl">
            boosting employee engagement: strategies for a motivated workforce.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagementCards.map((card, i) => (
              <article key={i} className="group cursor-pointer">
                <div className="overflow-hidden rounded relative">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-full border-2 border-[#2175D9] opacity-70" />
                  <div className="absolute top-7 right-7 w-5 h-5 rounded-full bg-[#2175D9] opacity-50" />
                </div>
                <p className="mt-4 text-[15px] text-[#0f1941] leading-6 group-hover:text-[#2175D9] transition-colors">
                  {card.title}
                </p>
                <button className="mt-2 text-[#2175D9] text-sm underline underline-offset-4 hover:text-[#0b1f4d] transition-colors">
                  read more
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT SUCCESS STORIES ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[360px]">
        <div className="bg-[#0b1f4d] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-[#46E673] text-xs uppercase tracking-widest mb-3 font-semibold">
            testimonials
          </p>
          <h2 className="text-[28px] md:text-[40px] tracking-[-2px] leading-[32px] md:leading-[44px] mb-5">
            client success stories &amp; testimonials.
          </h2>
          <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-md">
            see how we've helped organisations transform their workforce strategies, improve employee engagement, reduce attrition, and build high-performing cultures that deliver lasting results.
          </p>
          <button className="h-[50px] px-8 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors w-fit">
            know more
          </button>
        </div>
        <div className="relative overflow-hidden min-h-[280px]">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
            alt="client success"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/15" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-48 rounded-full border-4 border-[#2175D9] opacity-60" />
            <div className="absolute w-28 h-28 rounded-full border-2 border-[#2175D9] opacity-50" />
            <div className="absolute w-12 h-12 rounded-full bg-[#2175D9] opacity-40" />
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-lg">
            <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
              stay informed
            </p>
            <h3 className="text-[28px] md:text-[40px] tracking-[-2px] leading-[32px] md:leading-[44px] text-[#0f1941] mb-4">
              workforce insights delivered to your inbox.
            </h3>
            <p className="text-[#475569] text-base leading-relaxed mb-6 max-w-md">
              get the latest workforce advisory insights, employee engagement research, talent strategy guides and market intelligence delivered straight to your inbox.
            </p>
            <div className="flex max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="enter your work email"
                className="w-full border border-[#cfd4dc] px-4 h-12 text-sm bg-white focus:outline-none focus:border-[#2175D9]"
              />
              <button className="h-12 px-6 bg-[#2175D9] text-white text-sm font-medium hover:bg-[#1a5db0] transition-colors flex-shrink-0">
                subscribe
              </button>
            </div>
          </div>
          <div className="flex-shrink-0">
            <EnvelopeSVG />
          </div>
        </div>
      </section>

       
      


    </div>
  );
};

export default WorkforceAdvisory;
