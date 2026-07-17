import React, { useState } from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "../../for_talent/operational/gps";

/* ─── HERO SVG — rocket launch ─── */

const RocketSVG = () => (
  <svg viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Exhaust flames */}
    <ellipse cx="98" cy="182" rx="10" ry="18" fill="#f5c800" opacity="0.7" transform="rotate(-45 98 182)" />
    <ellipse cx="88" cy="192" rx="7"  ry="13" fill="#46E673" opacity="0.6" transform="rotate(-45 88 192)" />
    {/* Rocket body */}
    <path
      d="M160 50 Q180 50 195 70 L210 110 L160 140 L110 110 L125 70 Q140 50 160 50 Z"
      fill="#2175D9"
      transform="rotate(-45 160 95)"
      opacity="0.9"
    />
    {/* Rocket nose cone */}
    <path
      d="M160 30 Q170 30 178 50 L160 55 L142 50 Q150 30 160 30 Z"
      fill="#0b1f4d"
      transform="rotate(-45 160 95)"
    />
    {/* Porthole circle */}
    <circle cx="148" cy="95" r="12" fill="white" opacity="0.9" />
    <circle cx="148" cy="95" r="7"  fill="#2175D9" opacity="0.7" />
    {/* Left fin */}
    <path d="M118 118 L100 140 L125 132 Z" fill="#2175D9" opacity="0.7" />
    {/* Right fin */}
    <path d="M178 118 L196 140 L171 132 Z" fill="#2175D9" opacity="0.7" />
    {/* Orbit ring */}
    <ellipse cx="148" cy="95" rx="80" ry="30" stroke="#2175D9" strokeWidth="1.5" strokeDasharray="8 5" opacity="0.35" transform="rotate(-15 148 95)" />
    {/* Stars / dots */}
    <circle cx="218" cy="42"  r="4" fill="#46E673" opacity="0.7" />
    <circle cx="50"  cy="60"  r="3" fill="#2175D9" opacity="0.5" />
    <circle cx="230" cy="155" r="3" fill="#f5c800" opacity="0.5" />
    <circle cx="40"  cy="170" r="5" fill="#2175D9" opacity="0.3" />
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

const compensationCards = [
  {
    title: "complete guide to employee compensation and benefits.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=360&fit=crop",
  },
  {
    title: "tips for developing an effective employee compensation package.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=360&fit=crop",
  },
  {
    title: "how employers can help employees find the right compensation.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=360&fit=crop",
  },
];

const footerCols = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create job alert", "salary guide", "career advice"],
  },
  {
    title: "for employers",
    links: ["talent export", "executive search", "managed services", "hire to retire", "contact us"],
  },
  {
    title: "workforce insights",
    links: ["benefits guide", "market trends", "reports", "resources", "case studies"],
  },
  {
    title: "help",
    links: ["contact us", "privacy policy", "terms & conditions", "accessibility", "support"],
  },
];

/* ─── MAIN COMPONENT ─── */

const Talent_Export = () => {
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
              <h1 className="text-[44px] md:text-[62px] tracking-[-3px] leading-[48px] md:leading-[66px] font-light">
                talent <span className="font-semibold">export.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                bridging the global talent gap with skilled professionals — connecting your business to the world's best talent and opening up new markets through strategic cross-border workforce solutions.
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
              <div className="w-[260px] h-[210px]">
                <RocketSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <p className="text-[#0f1941] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-light">
            tailored talent export services for sustainable business growth.
          </p>
          <p className="text-[#475569] text-base leading-relaxed">
            our talent export solutions help organisations source, deploy and manage skilled professionals across borders — navigating complex compliance, immigration, and employment frameworks so you can scale internationally with confidence.
          </p>
        </div>
      </section>

      {/* ── BRIDGING THE GAP SPLIT ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[380px]">
        {/* Left — blue content */}
        <div className="bg-[#2175D9] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-white/70 text-xs uppercase tracking-widest mb-3 font-semibold">
            our value
          </p>
          <h2 className="text-[28px] md:text-[44px] tracking-[-2px] leading-[32px] md:leading-[48px] mb-5">
            bridging the talent-supply gap with global expertise.
          </h2>
          <p className="text-white/80 text-base leading-relaxed mb-8 max-w-md">
            with a presence in 39 markets and deep expertise in international workforce mobility, spineor helps you access skilled talent pools across geographies — managing every step from sourcing and assessment through to deployment and ongoing support.
          </p>
          <Link to="/for_employer/callback">
            <button className="h-[50px] px-8 text-sm border-2 border-white text-white hover:bg-white hover:text-[#2175D9] rounded transition-colors w-fit">
              learn more
            </button>
          </Link>
        </div>
        {/* Right — image */}
        <div className="relative overflow-hidden min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop"
            alt="global talent export"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/15" />
          <div className="absolute top-6 right-6 w-20 h-20 rounded-full border-2 border-white opacity-40" />
          <div className="absolute top-10 right-10 w-9 h-9 rounded-full bg-white opacity-20" />
        </div>
      </section>

      

      {/* ── COMPENSATION & BENEFITS CARDS ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            insights
          </p>
          <h2 className="text-[24px] md:text-[34px] tracking-[-1.5px] leading-[28px] md:leading-[40px] text-[#0f1941] mb-10 max-w-2xl">
            understanding employee compensation and benefits key insights and strategies.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {compensationCards.map((card, i) => (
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
            discover how we've helped businesses expand internationally, source specialist talent globally, and build compliant cross-border workforce operations with confidence.
          </p>
          <button className="h-[50px] px-8 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors w-fit">
            read more
          </button>
        </div>
        <div className="relative overflow-hidden min-h-[280px]">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop"
            alt="client success"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/10" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-44 h-44 rounded-full border-4 border-[#2175D9] opacity-55" />
            <div className="absolute w-10 h-10 rounded-full bg-[#2175D9] opacity-40" />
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
              get the latest talent export trends, global compensation benchmarks, cross-border compliance updates, and international workforce strategy insights delivered straight to your inbox.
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

      

      {/* ── FIND LOCATION ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-md">
            <h3 className="text-[36px] md:text-[52px] tracking-[-2.5px] leading-[40px] md:leading-[56px] text-[#0f1941] mb-4">
              find location.
            </h3>
            <p className="text-[#475569] text-base leading-relaxed mb-6">
              find a spineor office close to you.
            </p>
            <div className="flex max-w-sm">
              <input
                type="text"
                placeholder="postcode / city"
                className="w-full border border-[#cfd4dc] px-4 h-12 text-sm bg-white focus:outline-none focus:border-[#2175D9]"
              />
              <button className="h-12 w-12 bg-[#2175D9] text-white flex items-center justify-center hover:bg-[#1a5db0] transition-colors flex-shrink-0 text-lg">
                →
              </button>
            </div>
          </div>
          <div className="flex-shrink-0">
            <GPS_Comp />
          </div>
        </div>
      </section>

     

    </div>
  );
};

export default Talent_Export;
