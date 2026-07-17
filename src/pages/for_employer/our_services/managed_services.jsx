import React, { useState } from "react";
import { Link } from "react-router-dom";
import GPS_Comp from "../../for_talent/operational/gps";

/* ─── HERO SVG — Equaliser bars ─── */

const EqualizerSVG = () => (
  <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* Bar group */}
    <rect x="20"  y="100" width="22" height="90"  rx="11" fill="#2175D9" opacity="0.5" />
    <rect x="52"  y="60"  width="22" height="130" rx="11" fill="#2175D9" opacity="0.7" />
    <rect x="84"  y="20"  width="22" height="170" rx="11" fill="#2175D9" />
    <rect x="116" y="50"  width="22" height="140" rx="11" fill="#2175D9" />
    <rect x="148" y="80"  width="22" height="110" rx="11" fill="#2175D9" opacity="0.85" />
    <rect x="180" y="110" width="22" height="80"  rx="11" fill="#2175D9" opacity="0.6" />
    <rect x="212" y="130" width="22" height="60"  rx="11" fill="#2175D9" opacity="0.4" />
    {/* Accent dot top */}
    <circle cx="95"  cy="14"  r="8"  fill="#46E673" />
    <circle cx="127" cy="44"  r="5"  fill="#46E673" opacity="0.7" />
    {/* Baseline */}
    <line x1="10" y1="192" x2="250" y2="192" stroke="#1e3a6e" strokeWidth="1.5" opacity="0.5" />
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

const planningCards = [
  {
    title: "what is workforce planning and why is it important?",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=500&h=360&fit=crop",
  },
  {
    title: "common workforce planning challenges and how to tackle them.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=360&fit=crop",
  },
  {
    title: "5 steps to workforce planning for success: tips for success.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&h=360&fit=crop",
  },
];

const footerCols = [
  {
    title: "find a job",
    links: ["search jobs", "saved jobs", "create job alert", "career advice", "salary guide"],
  },
  {
    title: "for employers",
    links: ["managed services", "executive search", "hire to retire", "workforce advisory", "contact us"],
  },
  {
    title: "workforce insights",
    links: ["market trends", "workforce planning", "reports", "resources", "case studies"],
  },
  {
    title: "help",
    links: ["contact us", "privacy policy", "terms & conditions", "accessibility", "support"],
  },
];

/* ─── MAIN COMPONENT ─── */

const Managed_Services = () => {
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
                managed <span className="font-semibold">services.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                optimise workforce efficiency, reduce operational complexity and drive measurable business outcomes with our end-to-end managed services solutions.
              </p>
              <div className="mt-8">
                <Link to="/for_employer/callback">
                  <button className="h-[50px] px-7 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors">
                    request a callback
                  </button>
                </Link>
              </div>
            </div>
            <div className="hidden md:flex items-center justify-center py-12">
              <div className="w-[280px] h-[200px]">
                <EqualizerSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <p className="text-[#0f1941] text-[20px] md:text-[26px] tracking-[-1px] leading-[28px] md:leading-[34px] font-light">
            expert talent acquisition and consultancy services that scale with you.
          </p>
          <p className="text-[#475569] text-base leading-relaxed">
            we bridge talent gaps with strategic hiring, vendor management and workforce consulting — giving you full visibility and control over your entire workforce supply chain while reducing risk and cost.
          </p>
        </div>
      </section>

      {/* ── ELEVATE SPLIT ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[380px]">
        {/* Left — blue */}
        <div className="bg-[#2175D9] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-white/70 text-xs uppercase tracking-widest mb-3 font-semibold">
            our value
          </p>
          <h2 className="text-[28px] md:text-[42px] tracking-[-2px] leading-[32px] md:leading-[46px] mb-5">
            elevate your business with our managed services.
          </h2>
          <p className="text-white/80 text-base leading-relaxed mb-8 max-w-md">
            from recruitment process outsourcing to managed service programs, we bring technology, data and human expertise together to deliver consistent quality at scale — wherever you operate.
          </p>
         
        </div>
        {/* Right — image */}
        <div className="relative overflow-hidden min-h-[300px]">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
            alt="managed services team"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/10" />
          <div className="absolute top-6 right-6 w-20 h-20 rounded-full border-2 border-white opacity-50" />
          <div className="absolute top-10 right-10 w-9 h-9 rounded-full bg-white opacity-30" />
        </div>
      </section>

     

      {/* ── STRATEGIC WORKFORCE PLANNING CARDS ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            resources
          </p>
          <h2 className="text-[26px] md:text-[36px] tracking-[-1.5px] leading-[30px] md:leading-[40px] text-[#0f1941] mb-10">
            strategic workforce planning.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {planningCards.map((card, i) => (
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
            see how we've helped organisations transform their workforce operations, reduce cost-per-hire, and build resilient talent pipelines with our managed services solutions.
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
              get the latest managed services trends, workforce planning guides, compliance updates, and market intelligence delivered straight to your inbox.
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

      {/* ── DOWNLOAD CTA STRIP ── */}
      <section className="bg-[#f3f3f1] py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-[22px] md:text-[34px] tracking-[-1.5px] leading-[28px] md:leading-[40px] text-[#0f1941] max-w-xl">
              prepare for the future with a workforce planning strategy.{" "}
              <span className="text-[#2175D9] font-semibold">download your copy now.</span>
            </h3>
          </div>
          <button className="flex-shrink-0 h-[50px] px-8 text-sm border-2 border-[#0f1941] text-[#0f1941] hover:bg-[#0f1941] hover:text-white rounded transition-colors font-medium">
            &amp; a lot more
          </button>
        </div>
      </section>

      
      

    </div>
  );
};

export default Managed_Services;
