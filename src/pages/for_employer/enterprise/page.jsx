import React, { useState } from "react";
import { Link } from "react-router-dom";
import { logNavigation } from "../../../utils/navigationLogger";

/* ─── SUB-COMPONENTS ─── */

const AccordionRow = ({ items }) => {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-0">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between py-4 border-b border-[#d1d5db] text-left"
          >
            <span className="text-[14px] text-[#0f1941]">{item.label}</span>
            <span className={`text-gray-400 ml-4 flex-shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}>
              ⌄
            </span>
          </button>
          {open === i && (
            <div className="bg-[#f0f4ff] px-4 py-3 text-sm text-[#475569] border-b border-[#d1d5db] leading-relaxed">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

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
            <span className="text-[14px] text-gray-200">{item.label}</span>
            <span className={`text-[#f5c800] ml-4 flex-shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}>
              ⌄
            </span>
          </button>
          {open === i && (
            <div className="bg-[#0d2660] px-4 py-3 text-sm text-gray-300 border-b border-[#1e3a6e] leading-relaxed">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/* ─── DATA ─── */

const exploreCards = [
  { title: "talent acquisition", anchor: "#talent-acquisition", icon: "🎯" },
  { title: "talent development", anchor: "#talent-development", icon: "📈" },
  { title: "talent transition", anchor: "#talent-transition", icon: "🔄" },
  { title: "advisory", anchor: "#advisory", icon: "💡" },
];

const acquisitionItems = [
  {
    label: "recruitment process outsourcing (RPO)",
    content: "RPO transfers all or part of your recruitment function to Spineor Enterprise. We act as an extension of your HR team, using our technology, data and expertise to deliver consistent, quality hires at scale.",
  },
  {
    label: "managed services programs (MSP)",
    content: "Our MSP solutions manage your contingent workforce end-to-end — from supplier management and compliance to analytics and cost control — giving you full visibility and control over your flexible workforce.",
  },
  {
    label: "services procurement and SOW management",
    content: "We help you manage statement-of-work engagements and services procurement with structured governance, risk management, and cost transparency across all service categories.",
  },
];

const developmentItems = [
  {
    label: "career coaching",
    content: "Our certified career coaches partner with your employees to accelerate growth, strengthen leadership capabilities, and build resilient, future-ready teams.",
  },
  {
    label: "leadership development programs",
    content: "Structured programs designed to identify, nurture and fast-track high-potential talent within your organisation — from emerging leaders to C-suite succession planning.",
  },
  {
    label: "skills assessment & upskilling",
    content: "Data-led skills gap analysis combined with targeted learning journeys to close capability gaps and future-proof your workforce.",
  },
];

const transitionItems = [
  {
    label: "outplacement",
    content: "We support employees through career transitions with coaching, CV writing, interview preparation and job search assistance — protecting your employer brand throughout.",
  },
  {
    label: "redeployment",
    content: "Before external hiring, we identify and redeploy internal talent to open roles — reducing costs, retaining institutional knowledge and improving employee engagement.",
  },
  {
    label: "pre-change support",
    content: "We work alongside your leadership team ahead of restructures or workforce changes to plan, communicate and execute transitions with minimal disruption.",
  },
];

const advisoryItems = [
  {
    label: "talent intelligence",
    content: "Our proprietary data and market insights give you a real-time view of labour market trends, competitor benchmarks, and talent availability — enabling smarter workforce decisions.",
  },
  {
    label: "technology consulting",
    content: "We help you select, implement and optimise HR technology — from ATS and VMS platforms to AI-powered talent tools — to maximise ROI and adoption.",
  },
  {
    label: "talent marketing & employer branding",
    content: "We build and amplify your employer brand to attract the right talent, through EVP development, targeted campaigns and candidate experience design.",
  },
  {
    label: "diversity, equity & inclusion",
    content: "Our DE&I practice embeds inclusive hiring practices, removes bias from your processes, and helps you build a workforce that reflects the communities you serve.",
  },
];

const rValues = [
  {
    icon: "🌐",
    title: "reach",
    desc: "With operations in 39 markets and placements of over 2 million people annually, Spineor has the global scale to meet your talent needs anywhere in the world.",
  },
  {
    icon: "📊",
    title: "richness",
    desc: "Access to deep talent pools, rich labour market data, and sector-specific expertise across every professional discipline and industry vertical.",
  },
  {
    icon: "🤝",
    title: "relationships",
    desc: "Long-term partnerships built on trust, transparency and measurable outcomes — with dedicated account teams who understand your business inside out.",
  },
];

/* ─── MAIN COMPONENT ─── */

const Enterprise = () => {
  return (
    <div className="w-full flex flex-col">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-[#0b1f4d] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 items-stretch min-h-[380px]">
            <div className="py-14 md:py-10 md:py-16 flex flex-col justify-center">
              <p className="text-[#f5c800] text-sm uppercase tracking-widest mb-3 font-semibold">
                for employers
              </p>
              <h1 className="text-[38px] md:text-[56px] tracking-[-2.5px] leading-[42px] md:leading-[60px] font-light">
                spineor
                <br />
                <span className="font-semibold">enterprise.</span>
              </h1>
              <p className="text-gray-300 mt-5 max-w-md text-base leading-relaxed">
                delivering complete, large-scale talent solutions — recruitment outsourcing, workforce advisory, and talent management all in one strategic partner.
              </p>
              <div className="mt-8 flex gap-4">
                <Link to="/contact">
                  <button className="h-[50px] px-7 text-sm border-2 border-white text-white hover:bg-white hover:text-[#0b1f4d] rounded transition-colors">
                    contact us
                  </button>
                </Link>
                <a href="#talent-acquisition">
                  <button className="h-[50px] px-7 text-sm bg-[#f5c800] text-[#0b1f4d] font-semibold hover:bg-[#e6b800] rounded transition-colors">
                    explore solutions
                  </button>
                </a>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative md:block hidden">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=700&h=500&fit=crop"
                alt="spineor enterprise professional"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Yellow circle accent */}
              <div className="absolute top-8 right-8 w-24 h-24 rounded-full border-4 border-[#f5c800] opacity-80" />
              <div className="absolute top-14 right-14 w-12 h-12 rounded-full bg-[#f5c800] opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/*  */}

      {/* ── EXPLORE GLOBAL TALENT SOLUTIONS ── */}
      <section id="explore" className="bg-[#f3f3f1] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[26px] md:text-[34px] tracking-[-1.5px] text-[#0f1941] mb-8">
            explore global talent solutions.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {exploreCards.map((card) => (
              <a
                key={card.title}
                href={card.anchor}
                className="group bg-[#0b1f4d] text-white rounded p-6 flex flex-col gap-4 hover:bg-[#143580] transition-colors relative overflow-hidden"
              >
                {/* Yellow dot accent */}
                <div className="w-10 h-10 rounded-full bg-[#f5c800] flex items-center justify-center text-lg">
                  {card.icon}
                </div>
                <p className="text-[15px] font-medium capitalize leading-5">{card.title}</p>
                <svg className="w-5 h-5 text-[#f5c800] mt-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
                {/* Corner circle */}
                <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-[#f5c800] opacity-10 group-hover:opacity-20 transition-opacity" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── TALENT ACQUISITION ── */}
      <section id="talent-acquisition" className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div>
              <span className="inline-block bg-[#f5c800] text-[#0b1f4d] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded mb-4">
                solution 01
              </span>
              <h2 className="text-[30px] md:text-[40px] tracking-[-2px] leading-[34px] md:leading-[44px] text-[#0f1941] mb-5">
                talent acquisition.
              </h2>
              <p className="text-[#475569] text-base leading-relaxed mb-6 max-w-md">
                scalable, tech-enabled hiring solutions built around RPO and MSP — giving you quality talent at speed, with full visibility across your entire workforce supply chain.
              </p>
              <div className="overflow-hidden rounded">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=380&fit=crop"
                  alt="talent acquisition"
                  className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            {/* Right — accordion */}
            <div className="pt-2">
              <p className="text-sm text-[#6b7280] mb-4">our services include:</p>
              <AccordionRow items={acquisitionItems} />
            </div>
          </div>
        </div>
      </section>

      {/* ── TALENT DEVELOPMENT ── */}
      <section id="talent-development" className="bg-[#0b1f4d] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div>
              <span className="inline-block bg-[#f5c800] text-[#0b1f4d] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded mb-4">
                solution 02
              </span>
              <h2 className="text-[30px] md:text-[40px] tracking-[-2px] leading-[34px] md:leading-[44px] text-white mb-5">
                talent development.
              </h2>
              <p className="text-gray-300 text-base leading-relaxed mb-6 max-w-md">
                unlock the full potential of your workforce through targeted coaching, skills development, and leadership programs that drive measurable business outcomes.
              </p>
              <div className="overflow-hidden rounded">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=380&fit=crop"
                  alt="talent development"
                  className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            {/* Right — accordion */}
            <div className="pt-2">
              <p className="text-sm text-gray-400 mb-4">our services include:</p>
              <DarkAccordionRow items={developmentItems} />
            </div>
          </div>
        </div>
      </section>

      {/* ── TALENT TRANSITION ── */}
      <section id="talent-transition" className="bg-[#f8fafc] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div>
              <span className="inline-block bg-[#f5c800] text-[#0b1f4d] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded mb-4">
                solution 03
              </span>
              <h2 className="text-[30px] md:text-[40px] tracking-[-2px] leading-[34px] md:leading-[44px] text-[#0f1941] mb-5">
                talent transition.
              </h2>
              <p className="text-[#475569] text-base leading-relaxed mb-6 max-w-md">
                manage workforce change with empathy and precision — from outplacement and redeployment to pre-change planning that minimises disruption and protects your brand.
              </p>
              <div className="overflow-hidden rounded">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=380&fit=crop"
                  alt="talent transition"
                  className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            {/* Right — accordion */}
            <div className="pt-2">
              <p className="text-sm text-[#6b7280] mb-4">our services include:</p>
              <AccordionRow items={transitionItems} />
            </div>
          </div>
        </div>
      </section>

      {/* ── ADVISORY ── */}
      <section id="advisory" className="bg-[#0b1f4d] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div>
              <span className="inline-block bg-[#f5c800] text-[#0b1f4d] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded mb-4">
                solution 04
              </span>
              <h2 className="text-[30px] md:text-[40px] tracking-[-2px] leading-[34px] md:leading-[44px] text-white mb-5">
                advisory.
              </h2>
              <p className="text-gray-300 text-base leading-relaxed mb-6 max-w-md">
                expert workforce consulting powered by proprietary talent intelligence, technology advisory and DE&I expertise — to help you make smarter, faster people decisions.
              </p>
              <div className="overflow-hidden rounded relative">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=380&fit=crop"
                  alt="advisory"
                  className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
                />
                {/* Yellow circle accent on image */}
                <div className="absolute top-4 right-4 w-16 h-16 rounded-full border-4 border-[#f5c800]" />
              </div>
            </div>
            {/* Right — accordion */}
            <div className="pt-2">
              <p className="text-sm text-gray-400 mb-4">our services include:</p>
              <DarkAccordionRow items={advisoryItems} />
            </div>
          </div>
        </div>
      </section>

      {/* ── READY TO PARTNER CTA ── */}
      <section className="bg-[#0f1941] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <h3 className="text-[28px] md:text-[40px] tracking-[-2px] leading-[32px] md:leading-[44px] text-white max-w-lg">
            ready to partner with spineor enterprise?
          </h3>
          <Link to="/contact">
            <button className="flex-shrink-0 h-[52px] px-9 text-base bg-[#f5c800] text-[#0b1f4d] font-semibold hover:bg-[#e6b800] rounded transition-colors">
              contact us
            </button>
          </Link>
        </div>
      </section>

      {/* ── LATEST INSIGHTS ── */}
      <section className="bg-[#0b1f4d] py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[#f5c800] text-sm uppercase tracking-widest mb-3 font-semibold">insights</p>
            <h3 className="text-[28px] md:text-[40px] tracking-[-2px] leading-[32px] md:leading-[44px] text-white mb-5">
              see our latest insights.
            </h3>
            <p className="text-gray-300 text-base max-w-md leading-relaxed mb-7">
              explore our latest research, reports and thought leadership on the future of work, talent trends and workforce strategy.
            </p>
            <Link
              to="/resources/workforce_insights"
              onClick={() =>
                logNavigation(
                  "enterprise_explore_insights",
                  "/resources/workforce_insights",
                )
              }
            >
              <button className="h-[50px] px-8 text-sm border-2 border-[#f5c800] text-[#f5c800] hover:bg-[#f5c800] hover:text-[#0b1f4d] rounded transition-colors font-medium">
                explore insights
              </button>
            </Link>
          </div>
          <div className="overflow-hidden rounded">
            <img
              src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=700&h=420&fit=crop"
              alt="latest insights"
              className="w-full h-64 object-cover rounded hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </section>

      {/* ── ABOUT SPINEOR INC ── */}
      <section className="bg-white py-10 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h3 className="text-[26px] md:text-[34px] tracking-[-1.5px] text-[#0f1941] mb-3">
              about spineor inc.
            </h3>
            <p className="text-[#475569] max-w-2xl text-base leading-relaxed">
              spineor enterprise is the global talent leader — delivering human-forward solutions at scale through a unique combination of technology, data and genuine human connection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rValues.map((item) => (
              <div key={item.title} className="flex flex-col gap-4 p-6 border border-[#e5e7eb] rounded hover:border-[#2175D9] transition-colors">
                <div className="w-14 h-14 rounded-full bg-[#f5c800] flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                <h4 className="text-[18px] font-semibold text-[#0f1941] capitalize">{item.title}</h4>
                <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Enterprise;
