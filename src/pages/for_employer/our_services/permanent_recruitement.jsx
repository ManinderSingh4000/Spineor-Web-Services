import React, { useState } from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "../../for_talent/operational/gps";

/* ─── HERO SVG — people/team icon ─── */

const PeopleSVG = () => (
  <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Centre person */}
    <circle cx="140" cy="52" r="24" fill="#2175D9" opacity="0.9" />
    <path d="M100 140 Q100 100 140 100 Q180 100 180 140 L180 165 Q180 175 170 175 L110 175 Q100 175 100 165 Z" fill="#2175D9" opacity="0.9" />
    {/* Left person */}
    <circle cx="68"  cy="62" r="18" fill="#2175D9" opacity="0.55" />
    <path d="M36 145 Q36 112 68 112 Q100 112 100 145 L100 165 Q100 173 92 173 L44 173 Q36 173 36 165 Z" fill="#2175D9" opacity="0.55" />
    {/* Right person */}
    <circle cx="212" cy="62" r="18" fill="#2175D9" opacity="0.55" />
    <path d="M180 145 Q180 112 212 112 Q244 112 244 145 L244 165 Q244 173 236 173 L188 173 Q180 173 180 165 Z" fill="#2175D9" opacity="0.55" />
    {/* Connection arc */}
    <path d="M68 80 Q140 50 212 80" stroke="#46E673" strokeWidth="2" fill="none" strokeDasharray="6 4" opacity="0.7" />
    {/* Accent dots */}
    <circle cx="35"  cy="30" r="6" fill="#46E673" opacity="0.5" />
    <circle cx="245" cy="35" r="4" fill="#2175D9" opacity="0.4" />
    <circle cx="140" cy="190" r="5" fill="#46E673" opacity="0.4" />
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

const productivityCards = [
  {
    title: "5 ways to increase employee well-being and productivity.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=360&fit=crop",
  },
  {
    title: "proven strategies to boost employee productivity.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=360&fit=crop",
  },
  {
    title: "5 ways to get the most from your home working team.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&h=360&fit=crop",
  },
];

const footerCols = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create job alert", "salary guide", "career advice"],
  },
  {
    title: "for employers",
    links: ["permanent recruitment", "executive search", "managed services", "hire to retire", "contact us"],
  },
  {
    title: "workforce insights",
    links: ["productivity guide", "market trends", "reports", "resources", "case studies"],
  },
  {
    title: "help",
    links: ["contact us", "privacy policy", "terms & conditions", "accessibility", "support"],
  },
];

/* ─── MAIN COMPONENT ─── */

const PermanentRecruitement = () => {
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
                permanent <span className="font-semibold">recruitment solutions.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                connecting businesses with the right talent for long-term success — with a consultative, insight-led approach that goes beyond matching CVs to job descriptions.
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
              <div className="w-[280px] h-[200px]">
                <PeopleSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <p className="text-[#0f1941] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-light">
            in brief: permanent recruitment and staffing solutions.
          </p>
          <p className="text-[#475569] text-base leading-relaxed">
            our specialist consultants leverage deep industry knowledge, a vast candidate network, and data-led insights to source, screen and place permanent talent who are aligned with your culture, goals, and growth plans.
          </p>
        </div>
      </section>

      {/* ── PROFESSIONAL SEARCH & SELECTION SPLIT ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[380px]">
        {/* Left — image */}
        <div className="relative overflow-hidden min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop"
            alt="professional search and selection"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/15" />
          {/* Circle accent */}
          <div className="absolute top-8 left-8 w-20 h-20 rounded-full border-2 border-[#2175D9] opacity-60" />
          <div className="absolute top-12 left-12 w-9 h-9 rounded-full bg-[#2175D9] opacity-40" />
        </div>
        {/* Right — light content */}
        <div className="bg-[#f3f3f1] p-10 md:p-14 flex flex-col justify-center">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            our approach
          </p>
          <h2 className="text-[28px] md:text-[42px] tracking-[-2px] leading-[32px] md:leading-[46px] text-[#0f1941] mb-5">
            professional search &amp; selection.
          </h2>
          <p className="text-[#475569] text-base leading-relaxed mb-8 max-w-md">
            our professional search and selection service combines rigorous candidate assessment, sector-specific expertise, and a nationwide talent network to identify the right permanent hire for every role — from graduate to director level.
          </p>
          <Link to="/for_employer/callback">
            <button className="h-[50px] px-8 text-sm border-2 border-[#0f1941] text-[#0f1941] hover:bg-[#0f1941] hover:text-white rounded transition-colors w-fit">
              talk to an expert
            </button>
          </Link>
        </div>
      </section>

     

      {/* ── BOOSTING PRODUCTIVITY CARDS ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            insights
          </p>
          <h2 className="text-[26px] md:text-[36px] tracking-[-1.5px] leading-[30px] md:leading-[40px] text-[#0f1941] mb-10">
            boosting employee productivity.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {productivityCards.map((card, i) => (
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
                
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT SUCCESS STORIES ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[360px]">
        {/* Left — image */}
        <div className="relative overflow-hidden min-h-[280px]">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop"
            alt="client success"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/10" />
        </div>
        {/* Right — content */}
        <div className="bg-[#f3f3f1] p-10 md:p-14 flex flex-col justify-center">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            testimonials
          </p>
          <h2 className="text-[28px] md:text-[40px] tracking-[-2px] leading-[32px] md:leading-[44px] text-[#0f1941] mb-5">
            client success stories &amp; testimonials.
          </h2>
          <p className="text-[#475569] text-base leading-relaxed mb-8 max-w-md">
            see how we've helped businesses across industries secure permanent talent that drives performance, reduces attrition, and builds long-term organisational capability.
          </p>
          <button className="h-[50px] px-8 text-sm border-2 border-[#0f1941] text-[#0f1941] hover:bg-[#0f1941] hover:text-white rounded transition-colors w-fit">
            read more
          </button>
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
              get the latest permanent recruitment trends, candidate market updates, productivity research, and workforce strategy insights delivered straight to your inbox.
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

export default PermanentRecruitement;
