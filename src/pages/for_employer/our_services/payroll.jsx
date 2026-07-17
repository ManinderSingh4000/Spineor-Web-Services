import React, { useState } from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "../../for_talent/operational/gps";

/* ─── HERO SVG — overlapping bubble circles ─── */

const BubbleSVG = () => (
  <svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Large circle */}
    <circle cx="140" cy="110" r="95" fill="#2175D9" opacity="0.18" />
    <circle cx="140" cy="110" r="95" stroke="#2175D9" strokeWidth="2.5" opacity="0.5" />
    <circle cx="140" cy="110" r="65" fill="#2175D9" opacity="0.25" />
    <circle cx="140" cy="110" r="65" stroke="#2175D9" strokeWidth="2" opacity="0.6" />
    <circle cx="140" cy="110" r="38" fill="#2175D9" opacity="0.55" />
    {/* Small overlapping circle top-right */}
    <circle cx="210" cy="55" r="42" fill="#46E673" opacity="0.20" />
    <circle cx="210" cy="55" r="42" stroke="#46E673" strokeWidth="2" opacity="0.55" />
    <circle cx="210" cy="55" r="22" fill="#46E673" opacity="0.45" />
    {/* Dot accents */}
    <circle cx="52"  cy="170" r="7" fill="#2175D9" opacity="0.4" />
    <circle cx="240" cy="175" r="5" fill="#46E673" opacity="0.5" />
    <circle cx="68"  cy="38"  r="4" fill="#2175D9" opacity="0.35" />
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

const journeyCards = [
  {
    title: "the employee lifecycle: from hire to retire.",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=500&h=360&fit=crop",
  },
  {
    title: "how can you help to improve the candidate journey?",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&h=360&fit=crop",
  },
  {
    title: "simplifying payroll: helping to improve employee experience.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=360&fit=crop",
  },
];

const footerCols = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create job alert", "salary guide", "career advice"],
  },
  {
    title: "for employers",
    links: ["payroll services", "managed services", "executive search", "hire to retire", "contact us"],
  },
  {
    title: "workforce insights",
    links: ["market trends", "lifecycle model", "reports", "resources", "case studies"],
  },
  {
    title: "help",
    links: ["contact us", "privacy policy", "terms & conditions", "accessibility", "support"],
  },
];

/* ─── MAIN COMPONENT ─── */

const Payroll = () => {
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
                streamlined payroll transfers and{" "}
                <span className="font-semibold">tailored staffing solutions</span>{" "}
                for your business.
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                let us handle your payroll and staffing with precision — so you can focus on growing your business while we ensure full compliance and on-time delivery.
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
                <BubbleSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <p className="text-[#0f1941] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-light">
            your trusted partner for payroll transfers and staffing solutions.
          </p>
          <p className="text-[#475569] text-base leading-relaxed">
            our experienced consultants ensure end-to-end payroll compliance, accurate transfers, and seamless staffing operations — giving you transparency and peace of mind at every stage of the employee lifecycle.
          </p>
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

      {/* ── EMPLOYEE JOURNEY CARDS ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            resources
          </p>
          <h2 className="text-[24px] md:text-[34px] tracking-[-1.5px] leading-[28px] md:leading-[40px] text-[#0f1941] mb-10 max-w-2xl">
            navigating the employee journey: insights into life cycle and mapping.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journeyCards.map((card, i) => (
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
        <div className="bg-[#0b1f4d] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-[#46E673] text-xs uppercase tracking-widest mb-3 font-semibold">
            testimonials
          </p>
          <h2 className="text-[28px] md:text-[40px] tracking-[-2px] leading-[32px] md:leading-[44px] mb-5">
            client success stories &amp; testimonials.
          </h2>
          <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-md">
            explore how we've helped companies of all sizes simplify payroll, maintain compliance, and build workforce flexibility — reducing administrative burden and improving employee satisfaction.
          </p>
          
        </div>
        <div className="relative overflow-hidden min-h-[280px]">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
            alt="client success"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/10" />
          {/* Large target circle overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-48 rounded-full border-4 border-[#2175D9] opacity-60" />
            <div className="absolute w-28 h-28 rounded-full border-3 border-[#2175D9] opacity-50" />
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
              get the latest payroll compliance updates, employee lifecycle insights, staffing trends, and workforce management best practices delivered straight to your inbox.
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

      {/* ── LIFECYCLE CTA STRIP ── */}
      <section className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h3 className="text-[24px] md:text-[36px] tracking-[-1.5px] leading-[30px] md:leading-[42px] text-[#0f1941] mb-2">
              unlock the secret to boosting employee engagement by focusing on a positive employee experience.
            </h3>
            <p className="text-[#2175D9] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-semibold mt-2">
              get your free copy of our employee lifecycle model.
            </p>
          </div>
          <button className="flex-shrink-0 h-[50px] px-8 text-sm border-2 border-[#0f1941] text-[#0f1941] hover:bg-[#0f1941] hover:text-white rounded transition-colors font-medium">
            find out more
          </button>
        </div>
      </section>

      
      

    </div>
  );
};

export default Payroll;
