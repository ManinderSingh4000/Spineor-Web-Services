import React, { useState } from "react";
import { Link } from "react-router-dom";
import EnvelopeIcon from "../../../assets/envelope--background-yellow.svg";
import ExecIcon from "../../../assets/Executive-Recruitment.svg";

/* ─── SUB-COMPONENTS ─── */

const DarkAccordionRow = ({ items }) => {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-0">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between py-4 border-b border-[#1e3a6e] text-left"
          >
            <span className="text-[15px] text-gray-100">{item.label}</span>
            <span
              className={`text-[#f5c800] ml-4 flex-shrink-0 text-xl leading-none transition-transform duration-200 ${
                open === i ? "rotate-180" : ""
              }`}
            >
              ⌄
            </span>
          </button>
          {open === i && (
            <div className="bg-[#0d2660] px-4 py-4 text-sm text-gray-300 border-b border-[#1e3a6e] leading-relaxed">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const LightAccordionRow = ({ items }) => {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-0">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between py-4 border-b border-[#d1d5db] text-left"
          >
            <span className="text-[15px] text-[#0f1941]">{item.label}</span>
            <span
              className={`text-gray-400 ml-4 flex-shrink-0 text-xl leading-none transition-transform duration-200 ${
                open === i ? "rotate-180" : ""
              }`}
            >
              ⌄
            </span>
          </button>
          {open === i && (
            <div className="bg-[#f0f4ff] px-4 py-4 text-sm text-[#475569] border-b border-[#d1d5db] leading-relaxed">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/* ─── HERO SVG ─── */

const TargetCircleSVG = () => (
  <svg
    viewBox="0 0 320 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <circle cx="160" cy="160" r="155" stroke="#2175D9" strokeWidth="3" strokeDasharray="12 8" opacity="0.5" />
    <circle cx="160" cy="160" r="120" stroke="#2175D9" strokeWidth="2" opacity="0.3" />
    <circle cx="160" cy="160" r="85" stroke="#2175D9" strokeWidth="3" opacity="0.6" />
    <circle cx="160" cy="160" r="55" fill="#0d2660" stroke="#2175D9" strokeWidth="2" opacity="0.9" />
    <circle cx="160" cy="160" r="28" fill="#f5c800" opacity="0.9" />
    <circle cx="160" cy="160" r="12" fill="white" />
    <line x1="160" y1="0" x2="160" y2="105" stroke="#2175D9" strokeWidth="1.5" opacity="0.4" />
    <line x1="160" y1="215" x2="160" y2="320" stroke="#2175D9" strokeWidth="1.5" opacity="0.4" />
    <line x1="0" y1="160" x2="105" y2="160" stroke="#2175D9" strokeWidth="1.5" opacity="0.4" />
    <line x1="215" y1="160" x2="320" y2="160" stroke="#2175D9" strokeWidth="1.5" opacity="0.4" />
    <circle cx="255" cy="65" r="18" stroke="#f5c800" strokeWidth="2" opacity="0.7" />
    <circle cx="255" cy="65" r="9" fill="#f5c800" opacity="0.5" />
  </svg>
);

/* ─── BAR CHART SVG ─── */

const BarChartSVG = () => (
  <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-40 h-28">
    <rect x="20" y="80" width="28" height="50" rx="3" fill="#2175D9" opacity="0.7" />
    <rect x="58" y="55" width="28" height="75" rx="3" fill="#2175D9" opacity="0.85" />
    <rect x="96" y="30" width="28" height="100" rx="3" fill="#2175D9" />
    <rect x="134" y="10" width="28" height="120" rx="3" fill="#f5c800" />
    <line x1="10" y1="130" x2="175" y2="130" stroke="#1e3a6e" strokeWidth="1.5" />
    <path d="M 20 80 Q 58 55 96 30 Q 120 15 148 5" stroke="#f5c800" strokeWidth="2" fill="none" strokeDasharray="4 3" />
  </svg>
);

/* ─── DATA ─── */

const approachItems = [
  {
    label: "comprehensive understanding",
    content:
      "We begin with deep discovery sessions to thoroughly understand your organisation's culture, strategic priorities, leadership gaps, and the precise competencies required in your next executive hire.",
  },
  {
    label: "tailored search strategy",
    content:
      "Every search mandate is unique. We craft a bespoke search strategy — mapping target industries, geographies, and functional backgrounds — to surface the highest-calibre candidates efficiently.",
  },
  {
    label: "rigorous screening",
    content:
      "All candidates undergo multi-stage assessments including structured competency interviews, psychometric profiling, and thorough reference validation before being presented to you.",
  },
  {
    label: "collaborative engagement",
    content:
      "We act as an extension of your leadership team — maintaining transparent communication, joint decision-making checkpoints, and regular progress updates throughout the entire search.",
  },
  {
    label: "seamless onboarding",
    content:
      "Beyond the offer, we facilitate structured onboarding support to ensure your new leader integrates successfully, hits the ground running, and drives early impact.",
  },
  {
    label: "beyond recruitment",
    content:
      "Our relationship continues well after placement. We provide leadership coaching, pulse checks at 30/60/90-day milestones, and long-term succession planning advisory to protect your investment.",
  },
];

const faqItems = [
  {
    label: "Why should we engage Spineor? What makes you better or different?",
    content:
      "Spineor Executive Search combines global reach with deep local market knowledge. Our proprietary talent intelligence, dedicated research teams, and consultative methodology consistently deliver leaders who outperform market benchmarks — backed by a replacement guarantee.",
  },
  {
    label: "How long does a senior level search typically take?",
    content:
      "Most executive searches are completed within 6–10 weeks from brief to offer acceptance. Niche or confidential mandates may take slightly longer. We provide a detailed project timeline at the outset so you always know where you stand.",
  },
  {
    label: "What is the difference between Executive Search (ES) and standard recruitment?",
    content:
      "Standard recruitment is largely reactive, drawing from active job seekers. Executive Search is a proactive, research-led discipline — we identify and discreetly approach high-performing passive talent who are not actively looking, dramatically expanding your candidate universe.",
  },
  {
    label: "What is the difference in the service provided during a retained search and contingency?",
    content:
      "A retained search involves an agreed fee structure with dedicated research resources assigned exclusively to your mandate, offering greater commitment and confidentiality. Contingency search is paid only on successful placement, suitable for less senior or less complex roles.",
  },
  {
    label: "If we already have an agreement in place with Spineor for recruitment services, why do we need to sign an additional contract?",
    content:
      "Executive Search operates under a specialist service model with different terms, fee structures, and deliverables compared to standard staffing. A separate agreement ensures full clarity, appropriate legal protections, and service level commitments aligned to senior-level searches.",
  },
];

const teamMembers = [
  {
    name: "abhishek sharma",
    title: "Managing Director – Executive Search",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "amit kapoor",
    title: "Senior Partner – Financial Services",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "freeda george",
    title: "Partner – Technology & Digital",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&h=200&fit=crop&crop=face",
  },
];

const whyCards = [
  {
    label: "industry expertise",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=360&fit=crop",
    desc: "Sector-specific consultants with deep domain knowledge across technology, BFSI, FMCG, healthcare, and industrials.",
  },
  {
    label: "consultative approach",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=500&h=360&fit=crop",
    desc: "We act as a strategic partner — not just a recruiter — advising on leadership strategy, succession planning, and market benchmarks.",
  },
  {
    label: "global reach",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=360&fit=crop",
    desc: "Presence in 39 markets with a unified research infrastructure to source the best leadership talent wherever they are.",
  },
];

const successStories = [
  {
    tag: "technology",
    title: "a tech giant's support story.",
    desc: "How Spineor Executive Search placed a transformational CTO who rebuilt the engineering organisation and delivered 3x product velocity within 18 months.",
    arrow: true,
  },
  {
    tag: "FMCG",
    title: "a success story of a proud FMCG.",
    desc: "A leading FMCG brand needed a Chief Commercial Officer to drive pan-India distribution expansion. We identified and placed the right leader within 8 weeks.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop",
  },
];

const footerLinks = [
  {
    title: "for employers",
    links: ["executive search", "talent acquisition", "workforce advisory", "contact us"],
  },
  {
    title: "for talent",
    links: ["find a job", "executive jobs", "professional jobs", "salary guide"],
  },
  {
    title: "insights",
    links: ["leadership trends", "market reports", "workforce insights", "case studies"],
  },
  {
    title: "about spineor",
    links: ["who we are", "our offices", "careers at spineor", "privacy policy"],
  },
];

/* ─── MAIN COMPONENT ─── */

const Executive_Search = () => {
  return (
    <div className="w-full flex flex-col">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-[#0b1f4d] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center min-h-[400px] gap-10">
            <div className="py-10 md:py-16 md:py-24 flex flex-col justify-center">
              <p className="text-[#f5c800] text-xs uppercase tracking-widest mb-3 font-semibold">
                for employers · our services
              </p>
              <h1 className="text-[36px] md:text-[54px] tracking-[-2.5px] leading-[40px] md:leading-[58px] font-light">
                executive search: your{" "}
                <span className="font-semibold">bespoke leadership solution.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                find the right leaders to drive your business forward — with a search methodology built on insight, precision, and genuine partnership.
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
                <TargetCircleSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

    

      {/* ── OUR APPROACH ── */}
      <section id="approach" className="bg-[#0b1f4d] py-10 md:py-16 px-6 mt-5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-[#f5c800] text-xs uppercase tracking-widest mb-3 font-semibold">
                methodology
              </p>
              <h2 className="text-[30px] md:text-[44px] tracking-[-2px] leading-[34px] md:leading-[48px] text-white mb-5">
                our approach.
              </h2>
              <p className="text-gray-300 text-base leading-relaxed max-w-md">
                a proven six-step framework that ensures every executive placement is built on deep understanding, strategic alignment, and long-term success.
              </p>
            </div>
            <div className="pt-2">
              <DarkAccordionRow items={approachItems} />
            </div>
          </div>
        </div>
      </section>

      {/* ── MEET THE TEAM ── */}
      <section id="team" className="bg-[#f3f3f1] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            our specialists
          </p>
          <h2 className="text-[30px] md:text-[44px] tracking-[-2px] leading-[34px] md:leading-[48px] text-[#0f1941] mb-10">
            meet the team.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="bg-white rounded p-6 flex flex-col items-center text-center border border-[#e5e7eb] hover:border-[#2175D9] transition-colors">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-[#f5c800]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-[17px] font-semibold text-[#0f1941] capitalize mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-[#6b7280] leading-5">{member.title}</p>
                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ── */}
      <section id="why-choose" className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            our strengths
          </p>
          <h2 className="text-[30px] md:text-[44px] tracking-[-2px] leading-[34px] md:leading-[48px] text-[#0f1941] mb-10">
            why choose spineor executive search?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyCards.map((card, i) => (
              <div key={i} className="group relative overflow-hidden rounded h-72">
                <img
                  src={card.image}
                  alt={card.label}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f4d]/90 via-[#0b1f4d]/30 to-transparent" />
                {/* Blue circle accent */}
                <div className="absolute top-4 right-4 w-14 h-14 rounded-full border-2 border-[#f5c800] opacity-70" />
                <div className="absolute top-7 right-7 w-8 h-8 rounded-full bg-[#f5c800] opacity-40" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white font-semibold text-[17px] capitalize mb-1">{card.label}</p>
                  <p className="text-gray-300 text-sm leading-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR SERVICES ── */}
      <section id="services" className="grid grid-cols-1 md:grid-cols-2">
        {/* Left — dark */}
        <div className="bg-[#0b1f4d] text-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-[#f5c800] text-xs uppercase tracking-widest mb-3 font-semibold">
            what we offer
          </p>
          <h2 className="text-[30px] md:text-[42px] tracking-[-2px] leading-[34px] md:leading-[46px] mb-6">
            our services includes.
          </h2>
          <ul className="space-y-4 text-gray-200 text-base">
            {[
              "leadership hiring & C-suite placement",
              "talent mapping & market intelligence",
              "diversity & inclusion executive search",
              "succession planning & pipeline advisory",
              "interim & fractional leadership",
              "onboarding & integration support",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-[#f5c800] flex-shrink-0 flex items-center justify-center">
                  <svg className="w-3 h-3 text-[#0b1f4d]" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
         
        </div>
        {/* Right — image with circle overlay */}
        <div className="relative overflow-hidden min-h-[360px]">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop"
            alt="executive leadership meeting"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b1f4d]/20" />
          {/* Eye/lens circle accent */}
          <div className="absolute top-1/2 right-10 -translate-y-1/2 w-28 h-28 rounded-full border-4 border-[#f5c800] opacity-80" />
          <div className="absolute top-1/2 right-[68px] -translate-y-1/2 w-12 h-12 rounded-full bg-[#f5c800] opacity-50" />
        </div>
      </section>

      {/* ── SUCCESS STORIES ── */}
      <section id="stories" className="bg-[#f8fafc] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#2175D9] text-xs uppercase tracking-widest mb-3 font-semibold">
            client outcomes
          </p>
          <h2 className="text-[30px] md:text-[44px] tracking-[-2px] leading-[34px] md:leading-[48px] text-[#0f1941] mb-10">
            success stories.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 — with chart SVG */}
            <div className="bg-white rounded p-8 border border-[#e5e7eb] hover:border-[#2175D9] transition-colors flex flex-col justify-between min-h-[280px]">
              <div>
                <span className="inline-block bg-[#f5c800] text-[#0b1f4d] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded mb-4">
                  {successStories[0].tag}
                </span>
                <h3 className="text-[22px] md:text-[28px] tracking-[-1.5px] text-[#0f1941] mb-3">
                  {successStories[0].title}
                </h3>
                <p className="text-[#475569] text-sm leading-relaxed">{successStories[0].desc}</p>
              </div>
              <div className="flex items-end justify-between mt-6">
                <BarChartSVG />
                <svg className="w-12 h-12 text-[#f5c800]" viewBox="0 0 48 48" fill="none">
                  <path d="M8 40 L40 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M22 8 L40 8 L40 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            {/* Card 2 — with image */}
            <div className="relative overflow-hidden rounded min-h-[280px]">
              <img
                src={successStories[1].image}
                alt={successStories[1].title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f4d]/90 via-[#0b1f4d]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="inline-block bg-[#f5c800] text-[#0b1f4d] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded mb-3">
                  {successStories[1].tag}
                </span>
                <h3 className="text-[22px] md:text-[28px] tracking-[-1.5px] text-white mb-2">
                  {successStories[1].title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">{successStories[1].desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section id="faq" className="bg-[#0b1f4d] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-[#f5c800] text-xs uppercase tracking-widest mb-3 font-semibold">
                common questions
              </p>
              <h2 className="text-[30px] md:text-[44px] tracking-[-2px] leading-[34px] md:leading-[48px] text-white mb-5">
                FAQs.
              </h2>
              <p className="text-gray-300 text-base leading-relaxed max-w-sm">
                answers to the most common questions about our executive search process, timelines, and engagement models.
              </p>
            </div>
            <div className="pt-2">
              <DarkAccordionRow items={faqItems} />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#0f1941] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-[28px] md:text-[42px] tracking-[-2px] leading-[32px] md:leading-[46px] text-white max-w-lg">
              find leaders who shape the future — self-matched executive search consultants for your key roles.
            </h3>
          </div>
          <div className="flex flex-col gap-4 flex-shrink-0">
            <Link to="/for_employer/callback">
              <button className="h-[52px] px-9 text-base bg-[#f5c800] text-[#0b1f4d] font-semibold hover:bg-[#e6b800] rounded transition-colors w-full">
                let's connect
              </button>
            </Link>
           
          </div>
        </div>
      </section>


    </div>
  );
};

export default Executive_Search;
