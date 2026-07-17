import React, { useState } from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "../../for_talent/operational/gps";

/* ─── HERO SVG — star / award icon ─── */

const StarSVG = () => (
  <svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Outer glow ring */}
    <circle cx="140" cy="110" r="95" stroke="#2175D9" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.3" />
    {/* Star shape */}
    <path
      d="M140 28 L155 82 L212 82 L166 116 L182 170 L140 138 L98 170 L114 116 L68 82 L125 82 Z"
      fill="#2175D9"
      opacity="0.85"
    />
    {/* Inner lighter star */}
    <path
      d="M140 52 L151 85 L186 85 L158 105 L168 138 L140 120 L112 138 L122 105 L94 85 L129 85 Z"
      fill="white"
      opacity="0.25"
    />
    {/* Sparkle lines radiating out */}
    <line x1="140" y1="10"  x2="140" y2="24"  stroke="#46E673" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="140" y1="196" x2="140" y2="210" stroke="#46E673" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="50"  y1="110" x2="64"  y2="110" stroke="#2175D9" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    <line x1="216" y1="110" x2="230" y2="110" stroke="#2175D9" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    <line x1="73"  y1="43"  x2="83"  y2="53"  stroke="#46E673" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    <line x1="197" y1="43"  x2="207" y2="53"  stroke="#46E673" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    <line x1="73"  y1="177" x2="83"  y2="167" stroke="#2175D9" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    <line x1="197" y1="177" x2="207" y2="167" stroke="#2175D9" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    {/* Small accent dots */}
    <circle cx="42"  cy="42"  r="5" fill="#46E673" opacity="0.5" />
    <circle cx="238" cy="42"  r="4" fill="#2175D9" opacity="0.4" />
    <circle cx="238" cy="178" r="5" fill="#46E673" opacity="0.4" />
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

const upskillingCards = [
  {
    title: "reskilling and upskilling: changing your business for future success.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=360&fit=crop",
  },
  {
    title: "skill development: 11 training tips for upskilling your workforce.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=360&fit=crop",
  },
  {
    title: "introducing digital: 6 ways you'll want to invest in digital reskilling.",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=500&h=360&fit=crop",
  },
];

const footerCols = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create job alert", "salary guide", "career advice"],
  },
  {
    title: "for employers",
    links: ["talent acquisition", "executive search", "managed services", "hire to retire", "contact us"],
  },
  {
    title: "workforce insights",
    links: ["upskilling guide", "market trends", "reports", "resources", "case studies"],
  },
  {
    title: "help",
    links: ["contact us", "privacy policy", "terms & conditions", "accessibility", "support"],
  },
];

/* ─── MAIN COMPONENT ─── */

const TalentAcquisition = () => {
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
              <h1 className="text-[38px] md:text-[56px] tracking-[-3px] leading-[42px] md:leading-[60px] font-light">
                top talent <span className="font-semibold">acquisition services.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                attract, assess and onboard the right people at the right time — with scalable talent acquisition solutions powered by market intelligence, digital tools and specialist expertise.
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
                <StarSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <p className="text-[#0f1941] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-light">
            why choose spineor for expert talent acquisition?
          </p>
          <p className="text-[#475569] text-base leading-relaxed">
            we combine a deep candidate network, rigorous assessment frameworks, and data-driven market insights to deliver talent acquisition strategies that reduce time-to-hire, improve quality of hire, and align with your long-term workforce goals.
          </p>
        </div>
      </section>

      {/* ── LEADING TALENT ACQUISITION SPLIT ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[380px]">
        {/* Left — content */}
        <div className="bg-[#f3f3f1] p-10 md:p-14 flex flex-col justify-center">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            our expertise
          </p>
          <h2 className="text-[28px] md:text-[44px] tracking-[-2px] leading-[32px] md:leading-[48px] text-[#0f1941] mb-5">
            leading talent acquisition services.
          </h2>
          <p className="text-[#475569] text-base leading-relaxed mb-8 max-w-md">
            from volume hiring campaigns to niche specialist sourcing, our talent acquisition consultants design and deliver solutions that scale with your business — blending human expertise with smart technology to source, engage and convert the best candidates.
          </p>
          <Link to="/for_employer/callback">
            <button className="h-[50px] px-8 text-sm border-2 border-[#0f1941] text-[#0f1941] hover:bg-[#0f1941] hover:text-white rounded transition-colors w-fit">
              talk to an expert
            </button>
          </Link>
        </div>
        {/* Right — image */}
        <div className="relative overflow-hidden min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
            alt="talent acquisition services"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-amber-900/10" />
          <div className="absolute top-6 right-6 w-20 h-20 rounded-full border-2 border-white opacity-40" />
        </div>
      </section>

      {/* ── CONTACT CTA STRIP ── */}
      <section className="bg-[#0f1941] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <h3 className="text-[22px] md:text-[32px] tracking-[-1.5px] leading-[26px] md:leading-[38px] text-white max-w-xl">
            contact us to start a conversation about your talent needs.
          </h3>
          <Link to="/for_employer/callback">
            <button className="flex-shrink-0 h-[50px] px-8 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0f1941] rounded transition-colors">
              let's connect
            </button>
          </Link>
        </div>
      </section>

      {/* ── RESKILLING & UPSKILLING CARDS ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            insights
          </p>
          <h2 className="text-[24px] md:text-[34px] tracking-[-1.5px] leading-[28px] md:leading-[40px] text-[#0f1941] mb-10 max-w-2xl">
            reskilling and upskilling: building future ready skills.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upskillingCards.map((card, i) => (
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
            discover how we've helped organisations of all sizes transform their talent acquisition — reducing cost-per-hire, improving candidate experience, and building high-performing teams.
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
              get the latest talent acquisition strategies, reskilling & upskilling guides, hiring market data, and workforce planning insights delivered straight to your inbox.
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

      {/* ── UPSKILLING GUIDE CTA ── */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h3 className="text-[22px] md:text-[34px] tracking-[-1.5px] leading-[28px] md:leading-[42px] text-[#0f1941] mb-2">
              upskilling and reskilling: essential ingredients in your future success.
            </h3>
            <p className="text-[#2175D9] text-[18px] md:text-[24px] tracking-[-0.5px] leading-[24px] md:leading-[32px] font-semibold mt-3">
              download your copy now.
            </p>
          </div>
          <button className="flex-shrink-0 h-[50px] px-8 text-sm border-2 border-[#0f1941] text-[#0f1941] hover:bg-[#0f1941] hover:text-white rounded transition-colors font-medium">
            find out more
          </button>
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

      {/* ── FOOTER ── */}
      <footer className="bg-[#0b1f4d] text-white py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {footerCols.map((col) => (
              <div key={col.title}>
                <h4 className="text-[#46E673] text-sm font-semibold mb-4 uppercase tracking-wide">
                  {col.title}
                </h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  {col.links.map((link) => (
                    <li key={link} className="hover:text-white cursor-pointer transition-colors">
                      {link}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex gap-4 mb-8">
            {["f", "in", "tw", "yt"].map((s) => (
              <div
                key={s}
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-xs text-gray-300 hover:border-white hover:text-white cursor-pointer transition-colors"
              >
                {s}
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p>© 2026 Spineor India. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-white cursor-pointer transition-colors">privacy policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">terms of use</span>
              <span className="hover:text-white cursor-pointer transition-colors">cookie settings</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default TalentAcquisition;
