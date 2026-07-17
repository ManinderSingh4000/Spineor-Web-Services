import React, { useState } from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "../../for_talent/operational/gps";

/* ─── HERO SVG ─── */

const HireLogoSVG = () => (
  <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Outer dashed ring */}
    <circle cx="160" cy="160" r="150" stroke="#2175D9" strokeWidth="2" strokeDasharray="10 7" opacity="0.4" />
    {/* Middle ring */}
    <circle cx="160" cy="160" r="110" stroke="#2175D9" strokeWidth="2.5" opacity="0.5" />
    {/* Inner ring */}
    <circle cx="160" cy="160" r="72" stroke="#2175D9" strokeWidth="3" opacity="0.7" />
    {/* Centre hub */}
    <circle cx="160" cy="160" r="22" fill="#2175D9" opacity="0.9" />
    <circle cx="160" cy="160" r="10" fill="white" />
    {/* Arm 1 — top */}
    <line x1="160" y1="138" x2="160" y2="50" stroke="#2175D9" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="160" cy="46" r="10" fill="#46E673" />
    {/* Arm 2 — bottom-left */}
    <line x1="144" y1="169" x2="82" y2="245" stroke="#2175D9" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="78" cy="249" r="10" fill="#46E673" />
    {/* Arm 3 — bottom-right */}
    <line x1="176" y1="169" x2="238" y2="245" stroke="#2175D9" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="242" cy="249" r="10" fill="#46E673" />
    {/* Outer accent circle */}
    <circle cx="245" cy="72" r="16" stroke="#2175D9" strokeWidth="2" opacity="0.5" />
    <circle cx="245" cy="72" r="7" fill="#2175D9" opacity="0.4" />
  </svg>
);

/* ─── ENVELOPE SVG ─── */

const EnvelopeSVG = () => (
  <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-52 h-44">
    {/* Shadow */}
    <ellipse cx="110" cy="168" rx="72" ry="8" fill="#2175D9" opacity="0.12" />
    {/* Envelope body */}
    <rect x="20" y="40" width="180" height="115" rx="8" fill="white" stroke="#2175D9" strokeWidth="2.5" />
    {/* Envelope flap lines */}
    <polyline points="20,40 110,105 200,40" stroke="#2175D9" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
    <line x1="20" y1="155" x2="72" y2="103" stroke="#d1d5db" strokeWidth="1.5" />
    <line x1="200" y1="155" x2="148" y2="103" stroke="#d1d5db" strokeWidth="1.5" />
    {/* Download arrow circle */}
    <circle cx="110" cy="138" r="22" fill="#2175D9" />
    <line x1="110" y1="128" x2="110" y2="146" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    <polyline points="103,140 110,148 117,140" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── DATA ─── */

const insightCards = [
  {
    title: "what causes employee turnover and what to do about it.",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=500&h=360&fit=crop",
  },
  {
    title: "focusing on the high cost of employee turnover.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=360&fit=crop",
  },
  {
    title: "what are the best workforce strategies for employee retention?",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&h=360&fit=crop",
  },
];

const footerLinks = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create alert", "career advice"],
  },
  {
    title: "for employers",
    links: ["hire to retire", "executive search", "workforce advisory", "contact us"],
  },
  {
    title: "workforce insights",
    links: ["market trends", "reports", "resources", "case studies"],
  },
  {
    title: "help",
    links: ["contact us", "privacy policy", "terms & conditions", "support"],
  },
];

/* ─── MAIN COMPONENT ─── */

const HireToRetire = () => {
  const [email, setEmail] = useState("");

  return (
    <div className="w-full flex flex-col">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-[#0b1f4d] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center min-h-[400px] gap-10">
            <div className="py-10 md:py-16 md:py-24 flex flex-col justify-center">
              <p className="text-[#46E673] text-xs uppercase tracking-widest mb-3 font-semibold">
                for employers · our services
              </p>
              <h1 className="text-[36px] md:text-[52px] tracking-[-2.5px] leading-[40px] md:leading-[56px] font-light">
                complete{" "}
                <span className="font-semibold">hire-to-retire solutions</span>{" "}
                for optimal workforce management.
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                streamline every stage of the employee lifecycle — from recruitment and onboarding to payroll management, compliance, and eventual transition — with one strategic partner.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/for_employer/callback">
                  <button className="h-[50px] px-7 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors">
                    request a callback
                  </button>
                </Link>
              </div>
            </div>
            <div className="hidden md:flex items-center justify-center py-12">
              <div className="w-[300px] h-[300px]">
                <HireLogoSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <p className="text-[#0f1941] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-light">
            streamline your field force management with expert end-to-end solutions.
          </p>
          <p className="text-[#475569] text-base leading-relaxed">
            simplify managing your entire workforce with our team of specialists. we provide tailored recruitment, onboarding, training, deployment, payroll, compliance, and productivity management — covering every phase from hire to retire under one roof.
          </p>
        </div>
      </section>

      {/* ── HIRE TO RETIRE SPLIT ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[380px]">
        {/* Left — image */}
        <div className="relative overflow-hidden min-h-[280px]">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
            alt="hire to retire workforce"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/20" />
          {/* Blue circle accent */}
          <div className="absolute top-6 left-6 w-20 h-20 rounded-full border-3 border-[#2175D9] opacity-60" />
          <div className="absolute top-10 left-10 w-10 h-10 rounded-full bg-[#2175D9] opacity-40" />
        </div>
        {/* Right — dark content */}
        <div className="bg-[#0b1f4d] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-[#46E673] text-xs uppercase tracking-widest mb-3 font-semibold">
            our solution
          </p>
          <h2 className="text-[32px] md:text-[48px] tracking-[-2px] leading-[36px] md:leading-[52px] mb-5">
            hire to retire.
          </h2>
          <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-md">
            a fully integrated workforce lifecycle solution that manages every touchpoint between your organisation and its people — reducing complexity, cost, and compliance risk at every stage.
          </p>
          
        
        </div>
      </section>

     

      {/* ── INSIGHTS CARDS ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            workforce insights
          </p>
          <h2 className="text-[26px] md:text-[36px] tracking-[-1.5px] leading-[30px] md:leading-[40px] text-[#0f1941] mb-10 max-w-xl">
            understanding and managing employee turnover strategies for retention and success.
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
                  {/* Blue circle accent */}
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
        {/* Left — dark content */}
        <div className="bg-[#0b1f4d] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-[#46E673] text-xs uppercase tracking-widest mb-3 font-semibold">
            testimonials
          </p>
          <h2 className="text-[28px] md:text-[40px] tracking-[-2px] leading-[32px] md:leading-[44px] mb-5">
            client success stories &amp; testimonials.
          </h2>
          <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-md">
            explore how we've helped organisations across industries streamline their workforce lifecycle, reduce attrition, and drive measurable business outcomes.
          </p>
         
         
        </div>
        {/* Right — image */}
        <div className="relative overflow-hidden min-h-[280px]">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop"
            alt="client success stories"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/15" />
          {/* Blue circle accents */}
          <div className="absolute bottom-8 right-8 w-24 h-24 rounded-full border-4 border-[#2175D9] opacity-60" />
          <div className="absolute bottom-14 right-14 w-10 h-10 rounded-full bg-[#2175D9] opacity-40" />
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="bg-[#f3f3f1] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-lg">
            <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
              stay informed
            </p>
            <h3 className="text-[28px] md:text-[38px] tracking-[-2px] leading-[32px] md:leading-[42px] text-[#0f1941] mb-4">
              workforce insights delivered to your inbox.
            </h3>
            <p className="text-[#475569] text-base leading-relaxed mb-6 max-w-md">
              get the latest trends on employee retention, workforce management best practices, HR compliance updates, and more — delivered straight to your inbox.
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
          <div className="flex-shrink-1">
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

      {/* ── FOOTER ──
      <footer className="bg-[#0b1f4d] text-white py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {footerLinks.map((col) => (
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

          {/* Social icons */}
          {/* <div className="flex gap-4 mb-8"> */}
            {/* {["f", "in", "tw", "yt"].map((s) => (
              <div
                key={s}
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-xs text-gray-300 hover:border-white hover:text-white cursor-pointer transition-colors"
              >
                {s}
              </div>
            ))}
          </div> */}

          {/* <div className="pt-6 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p>© 2026 Spineor India. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-white cursor-pointer transition-colors">privacy policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">terms of use</span>
              <span className="hover:text-white cursor-pointer transition-colors">cookie settings</span>
            </div>
          </div>
        </div> */}
      {/* </footer>  */}

    </div>
  );
};

export default HireToRetire;
