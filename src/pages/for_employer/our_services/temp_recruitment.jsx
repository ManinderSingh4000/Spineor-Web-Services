import React, { useState } from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "../../for_talent/operational/gps";

/* ─── HERO SVG — connected people network ─── */

const NetworkSVG = () => (
  <svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Connection lines */}
    <line x1="60"  y1="70"  x2="140" y2="110" stroke="#2175D9" strokeWidth="1.5" opacity="0.5" />
    <line x1="220" y1="70"  x2="140" y2="110" stroke="#2175D9" strokeWidth="1.5" opacity="0.5" />
    <line x1="60"  y1="150" x2="140" y2="110" stroke="#2175D9" strokeWidth="1.5" opacity="0.5" />
    <line x1="220" y1="150" x2="140" y2="110" stroke="#2175D9" strokeWidth="1.5" opacity="0.5" />
    <line x1="60"  y1="70"  x2="60"  y2="150" stroke="#2175D9" strokeWidth="1"   opacity="0.3" />
    <line x1="220" y1="70"  x2="220" y2="150" stroke="#2175D9" strokeWidth="1"   opacity="0.3" />
    <line x1="60"  y1="70"  x2="220" y2="150" stroke="#2175D9" strokeWidth="1"   opacity="0.2" />
    <line x1="220" y1="70"  x2="60"  y2="150" stroke="#2175D9" strokeWidth="1"   opacity="0.2" />
    {/* Center hub */}
    <circle cx="140" cy="110" r="26" fill="#2175D9" opacity="0.2" />
    <circle cx="140" cy="110" r="26" stroke="#2175D9" strokeWidth="2" opacity="0.7" />
    <circle cx="140" cy="110" r="14" fill="#2175D9" opacity="0.7" />
    {/* Person — top-left */}
    <circle cx="60"  cy="58"  r="12" fill="#2175D9" opacity="0.6" />
    <path   d="M44 82 Q60 72 76 82" stroke="#2175D9" strokeWidth="2" fill="none" opacity="0.5" />
    {/* Person — top-right */}
    <circle cx="220" cy="58"  r="12" fill="#46E673" opacity="0.7" />
    <path   d="M204 82 Q220 72 236 82" stroke="#46E673" strokeWidth="2" fill="none" opacity="0.5" />
    {/* Person — bottom-left */}
    <circle cx="60"  cy="162" r="12" fill="#2175D9" opacity="0.5" />
    <path   d="M44 186 Q60 176 76 186" stroke="#2175D9" strokeWidth="2" fill="none" opacity="0.4" />
    {/* Person — bottom-right */}
    <circle cx="220" cy="162" r="12" fill="#46E673" opacity="0.55" />
    <path   d="M204 186 Q220 176 236 186" stroke="#46E673" strokeWidth="2" fill="none" opacity="0.4" />
    {/* Dot accents */}
    <circle cx="140" cy="20"  r="5" fill="#46E673" opacity="0.6" />
    <circle cx="140" cy="200" r="4" fill="#2175D9" opacity="0.4" />
    <circle cx="20"  cy="110" r="4" fill="#2175D9" opacity="0.3" />
    <circle cx="260" cy="110" r="4" fill="#46E673" opacity="0.4" />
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

const insightCards = [
  {
    title: "how temporary staffing can give your business a competitive edge.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&h=360&fit=crop",
  },
  {
    title: "managing seasonal demand spikes with a flexible temp workforce.",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=500&h=360&fit=crop",
  },
  {
    title: "temp-to-perm: turning trial hires into long-term talent assets.",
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
    links: ["temp recruitment", "managed services", "payroll services", "executive search", "contact us"],
  },
  {
    title: "workforce insights",
    links: ["market trends", "flexible staffing", "reports", "resources", "case studies"],
  },
  {
    title: "help",
    links: ["contact us", "privacy policy", "terms & conditions", "accessibility", "support"],
  },
];

/* ─── MAIN COMPONENT ─── */

const Temp_Recruitment = () => {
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
              <h1 className="text-[36px] md:text-[52px] tracking-[-2.5px] leading-[40px] md:leading-[56px] font-light">
                flexible temporary{" "}
                <span className="font-semibold">recruitment solutions</span>{" "}
                built for your business.
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                rapidly source skilled temporary workers who are ready to contribute from day one — helping you manage peaks, cover absences and stay agile in a changing market.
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
                <NetworkSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <p className="text-[#0f1941] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-light">
            your on-demand workforce partner for every season and every need.
          </p>
          <p className="text-[#475569] text-base leading-relaxed">
            our specialist consultants connect you with pre-screened, job-ready temporary professionals across industries — giving your business the speed and flexibility to respond to demand without the overhead of permanent headcount.
          </p>
        </div>
      </section>

      {/* ── VALUE SPLIT ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[380px]">
        {/* Left — blue */}
        <div className="bg-[#2175D9] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-white/70 text-xs uppercase tracking-widest mb-3 font-semibold">
            our value
          </p>
          <h2 className="text-[28px] md:text-[42px] tracking-[-2px] leading-[32px] md:leading-[46px] mb-5">
            scale your workforce up or down — exactly when you need it.
          </h2>
          <p className="text-white/80 text-base leading-relaxed mb-8 max-w-md">
            from single placements to high-volume temporary programmes, we leverage deep talent pools, smart matching technology, and decades of market expertise to place the right people — fast.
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
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
            alt="temporary recruitment team"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/10" />
          <div className="absolute top-6 right-6 w-20 h-20 rounded-full border-2 border-white opacity-50" />
          <div className="absolute top-10 right-10 w-9 h-9 rounded-full bg-white opacity-30" />
        </div>
      </section>

      {/* ── WHY TEMP STAFFING — 3-COLUMN FEATURE STRIP ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            why temp recruitment
          </p>
          <h2 className="text-[26px] md:text-[36px] tracking-[-1.5px] leading-[30px] md:leading-[40px] text-[#0f1941] mb-10 max-w-2xl">
            built for speed, compliance and workforce flexibility.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
                    <circle cx="24" cy="24" r="22" stroke="#2175D9" strokeWidth="2" />
                    <polyline points="16,24 22,30 32,18" stroke="#2175D9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                heading: "fast placement",
                body: "access our extensive pre-vetted talent pool and fill roles in hours, not weeks — minimising downtime and keeping your operations running smoothly.",
              },
              {
                icon: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
                    <rect x="8" y="12" width="32" height="26" rx="3" stroke="#2175D9" strokeWidth="2" />
                    <line x1="16" y1="8" x2="16" y2="16" stroke="#2175D9" strokeWidth="2" strokeLinecap="round" />
                    <line x1="32" y1="8" x2="32" y2="16" stroke="#2175D9" strokeWidth="2" strokeLinecap="round" />
                    <line x1="8"  y1="22" x2="40" y2="22" stroke="#2175D9" strokeWidth="1.5" opacity="0.5" />
                  </svg>
                ),
                heading: "full compliance",
                body: "we handle all statutory obligations — contracts, payroll, IR35 assessments, right-to-work checks and insurance — so you stay fully compliant at every step.",
              },
              {
                icon: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
                    <path d="M10 38 L10 20 L24 10 L38 20 L38 38 Z" stroke="#2175D9" strokeWidth="2" strokeLinejoin="round" />
                    <rect x="19" y="28" width="10" height="10" rx="1" stroke="#2175D9" strokeWidth="1.5" />
                  </svg>
                ),
                heading: "sector expertise",
                body: "our consultants are specialists in your industry — from logistics and manufacturing to finance, technology and healthcare — providing talent that fits your exact requirements.",
              },
            ].map((feat, i) => (
              <div key={i} className="flex flex-col gap-4">
                <div>{feat.icon}</div>
                <h3 className="text-[18px] font-semibold text-[#0f1941] tracking-tight">
                  {feat.heading}
                </h3>
                <p className="text-[#475569] text-sm leading-relaxed">
                  {feat.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* ── INSIGHT CARDS ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            resources
          </p>
          <h2 className="text-[26px] md:text-[36px] tracking-[-1.5px] leading-[30px] md:leading-[40px] text-[#0f1941] mb-10">
            flexible staffing insights.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insightCards.map((card, i) => (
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
            discover how we've helped businesses across sectors fill critical temporary roles quickly, maintain full compliance, and build high-performing flexible workforces that scale with demand.
          </p>
          <button className="h-[50px] px-8 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors w-fit">
            read more
          </button>
        </div>
        <div className="relative overflow-hidden min-h-[280px]">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
            alt="client success"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/15" />
          <div className="absolute bottom-8 right-8 w-24 h-24 rounded-full border-4 border-[#2175D9] opacity-60" />
          <div className="absolute bottom-14 right-14 w-10 h-10 rounded-full bg-[#2175D9] opacity-40" />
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
              get the latest temporary staffing trends, flexible workforce strategies, compliance guidance and market intelligence delivered straight to your inbox.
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

export default Temp_Recruitment;
